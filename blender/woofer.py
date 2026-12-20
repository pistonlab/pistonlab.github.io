# Cutaway woofer for the Piston Lab hero. Run:
#   Blender -b -P woofer.py -- still|anim OUTDIR
import bpy, bmesh, math, sys
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ["still", "/tmp"]
MODE, OUT = argv[0], argv[1]
FRAMES, AMP = 96, 0.009          # 2 strokes per loop, 9 mm peak (exaggerated; Xmax is 6 mm)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- helpers ----------
def mat(name, color, metal=0.0, rough=0.5, sss=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    return m

def shell(curve, t):
    """closed polygon from an open centre-line [(r,z)...] offset by thickness t"""
    a, b = [], []
    for i, (r, z) in enumerate(curve):
        p0 = Vector(curve[max(i - 1, 0)]); p1 = Vector(curve[min(i + 1, len(curve) - 1)])
        d = (p1 - p0).normalized(); n = Vector((-d.y, d.x)) * (t / 2)
        a.append((r + n.x, z + n.y)); b.append((r - n.x, z - n.y))
    return a + b[::-1]

def lathe(name, poly, material, steps=96, sweep=270, weights=None):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    vs = [bm.verts.new((max(r, 0.0), 0, z)) for r, z in poly]
    bm.faces.new(vs)
    bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], cent=(0, 0, 0), axis=(0, 0, 1),
                   angle=math.radians(sweep), steps=steps, use_duplicate=False)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(35))
    ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob)
    ob.data.materials.append(material)
    ob.rotation_euler.z = math.radians(-5)
    if weights:   # flexible part: inner edge moves with the cone, outer edge fixed
        ob.shape_key_add(name="Basis"); k = ob.shape_key_add(name="move")
        k.slider_min, k.slider_max = -1, 1
        for v, kv in zip(me.vertices, k.data):
            r = math.hypot(v.co.x, v.co.y); kv.co.z = v.co.z + AMP * weights(r)
    return ob

def arc(cx, cz, R, a0, a1, n=24):
    return [(cx + R * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cz + R * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]

# ---------- materials ----------
M = dict(
    cone=mat("cone", (0.72, 0.73, 0.75), metal=1.0, rough=0.32),
    cap=mat("cap", (0.05, 0.05, 0.055), rough=0.45),
    rubber=mat("rubber", (0.025, 0.025, 0.028), rough=0.7),
    basket=mat("basket", (0.10, 0.105, 0.115), metal=0.6, rough=0.45),
    steel=mat("steel", (0.55, 0.56, 0.58), metal=1.0, rough=0.28),
    ferrite=mat("ferrite", (0.13, 0.13, 0.14), rough=0.8),
    copper=mat("copper", (0.80, 0.42, 0.20), metal=1.0, rough=0.3),
    spider=mat("spider", (0.78, 0.62, 0.30), rough=0.85),
    former=mat("former", (0.85, 0.80, 0.65), rough=0.6),
)

# ---------- geometry (metres, roughly a 6.5" woofer) ----------
RC = 0.0136                                         # voice-coil radius
cone_line = [(RC + (0.0665 - RC) * s, 0.0 + 0.0367 * (s ** 0.85)) for s in [i / 30 for i in range(31)]]
moving = [
    lathe("cone", shell(cone_line, 0.0012), M["cone"]),
    lathe("dustcap", shell(arc(0, -0.0286, 0.0446, 57.4, 90), 0.0010), M["cap"]),
    lathe("former", [(RC - 0.0004, -0.046), (RC, -0.046), (RC, -0.0006), (RC - 0.0004, -0.0006)], M["former"]),
    lathe("coil", [(RC, -0.047), (RC + 0.0011, -0.047), (RC + 0.0011, -0.031), (RC, -0.031)], M["copper"]),
]
sur = arc(0.072, 0.035, 0.008, 180, 0)
lathe("surround", shell(sur, 0.0016), M["rubber"], weights=lambda r: max(0, min(1, (0.080 - r) / 0.0135)))
spider_line = [(0.0140 + (0.060 - 0.0140) * s, -0.012 + 0.0022 * math.sin(s * 7 * math.pi)) for s in [i / 120 for i in range(121)]]
lathe("spider", shell(spider_line, 0.0008), M["spider"], weights=lambda r: max(0, min(1, (0.060 - r) / 0.046)))
lathe("frame", [(0.079, 0.0335), (0.092, 0.0335), (0.092, 0.0275), (0.056, -0.020), (0.050, -0.036), (0.046, -0.036), (0.052, -0.020), (0.0865, 0.0275), (0.079, 0.0275)], M["basket"])
lathe("topplate", [(0.0150, -0.042), (0.050, -0.042), (0.050, -0.034), (0.0150, -0.034)], M["steel"])
lathe("magnet", [(0.024, -0.062), (0.052, -0.062), (0.052, -0.042), (0.024, -0.042)], M["ferrite"])
lathe("backplate", [(0.004, -0.068), (0.052, -0.068), (0.052, -0.062), (0.0125, -0.062), (0.0125, -0.034), (0.004, -0.034)], M["steel"])

# ---------- animation: x(t) = AMP sin(2π·2t/FRAMES) ----------
sc.frame_start, sc.frame_end = 1, FRAMES
sc.render.fps = 30
for f in range(1, FRAMES + 1):
    s = math.sin(2 * math.pi * 2 * (f - 1) / FRAMES)
    for ob in moving:
        ob.location.z = AMP * s; ob.keyframe_insert("location", index=2, frame=f)
    for name in ("surround", "spider"):
        kb = bpy.data.objects[name].data.shape_keys.key_blocks["move"]
        kb.value = s; kb.keyframe_insert("value", frame=f)
for ob in bpy.data.objects:
    ad = ob.animation_data or (ob.data.shape_keys.animation_data if ob.data and getattr(ob.data, "shape_keys", None) else None)

# ---------- camera & light ----------
cam_d = bpy.data.cameras.new("cam"); cam_d.lens = 68
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
cam.location = (0.34, -0.43, 0.30)
tgt = bpy.data.objects.new("tgt", None); sc.collection.objects.link(tgt); tgt.location = (0.0, 0.0, -0.012)
c = cam.constraints.new("TRACK_TO"); c.target = tgt; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"

def area(name, loc, power, size, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA"); d.energy = power; d.size = size; d.color = color
    o = bpy.data.objects.new(name, d); o.location = loc; sc.collection.objects.link(o)
    t = o.constraints.new("TRACK_TO"); t.target = tgt; t.track_axis = "TRACK_NEGATIVE_Z"; t.up_axis = "UP_Y"
area("key", (0.35, -0.15, 0.45), 6, 0.35, (1.0, 0.97, 0.92))
area("fill", (-0.40, -0.35, 0.15), 2, 0.5, (0.9, 0.95, 1.0))
area("rim", (-0.10, 0.40, 0.30), 5, 0.3)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.8, 0.8, 1)
w.node_tree.nodes["Background"].inputs[1].default_value = 0.12

# ---------- render ----------
r = sc.render
r.engine = "CYCLES"; sc.cycles.device = "GPU"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "METAL"; prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.samples = int(argv[3]) if len(argv) > 3 else (96 if MODE == "anim" else 256); sc.cycles.use_denoising = True
r.film_transparent = True
r.resolution_x, r.resolution_y = 1600, 900
r.resolution_percentage = int(argv[2]) if len(argv) > 2 else 100
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"
if MODE == "info":
    print("RANGE", sc.frame_start, sc.frame_end, r.fps, r.frame_map_old, r.frame_map_new, sc.frame_step)
elif MODE == "still":
    sc.frame_set(1 + FRAMES // 8)       # cone pushed out
    r.filepath = OUT + "/still.png"; bpy.ops.render.render(write_still=True)
else:
    r.use_overwrite = False; r.filepath = OUT + "/f_"; bpy.ops.render.render(animation=True)
