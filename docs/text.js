window.TEXT = {
en: {
  nav1: "1 · Mass on a spring", nav2: "2 · The circuit", nav3: "3 · Sound",
  kick: "A loudspeaker, from F = ma",
  h1: "Why does a speaker sound the way it does?",
  lead: "A woofer is a mass on a spring, pushed by a wire in a magnet, pushing air like a piston. A few steps of high-school physics turn that sentence into the curve printed on a real datasheet — and every section ends with the math, proved.",
  proof: "∑ The math, proved",
  s1_h: "A mass on a spring, pushed by a magnet",
  s1_p: "The cone has mass m. The rubber surround and the spider behind it act as a spring (stiffness k), air and material friction act as a damper (c), and the voice coil in the magnet gap feels a force BL·i. Newton's second law gives one equation:",
  s1_note: "Current fixed at a 0.3 A sine wave, BL = 6 T·m. Drag the sliders: a heavier cone or a softer spring moves the peak down; more damping flattens it.",
  t_f0: "Resonance f₀", t_xpk: "Excursion at f₀", t_q: "Sharpness Q",
  l_m: "Moving mass m", l_k: "Spring stiffness k", l_c: "Damping c", l_bl: "Force factor BL", l_re: "Coil resistance R<sub>e</sub>", l_v: "Input voltage", l_le: "Include voice-coil inductance L<sub>e</sub> = 0.73 mH",
  ax_f: "Frequency (Hz)", ax_x: "Excursion (mm)", ax_spl: "Sound pressure level (dB at 1 m)",
  s1_proof: `<h4>1. Forces</h4><p>Take x as the cone's displacement, positive outward. The spring pulls back (−kx), the damper opposes velocity (−cx′), the motor pushes with BL·i. Newton: $$m\\,x''=-k\\,x-c\\,x'+BL\\,i(t).$$</p>
<h4>2. Steady state under a sine wave</h4><p>Drive with i = I cos ωt and guess the cone answers at the same frequency, x = A cos ωt + B sin ωt. Then x″ = −ω²x and x′ = −Aω sin ωt + Bω cos ωt. Substituting and matching the cos and sin terms (write D = k − mω², E = cω, F = BL·I):</p>
$$D\\,A+E\\,B=F,\\qquad D\\,B-E\\,A=0.$$
<p>Solving: A = DF/(D²+E²), B = EF/(D²+E²), so the amplitude is</p>
$$X=\\sqrt{A^2+B^2}=\\frac{BL\\,I}{\\sqrt{(k-m\\omega^2)^2+(c\\,\\omega)^2}}.$$
<h4>3. Resonance</h4><p>The denominator is smallest when the spring term and the inertia term cancel, k = mω². That defines</p>
$$\\omega_0=\\sqrt{k/m},\\qquad f_0=\\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}},\\qquad Q=\\frac{\\omega_0 m}{c}.$$
<p>At ω₀ the amplitude is F/(cω₀): only damping limits it. Below ω₀ the spring dominates (X ≈ F/k); above it, inertia dominates (X ≈ F/(mω²)). (With damping the exact displacement peak sits slightly lower, at ω₀√(1 − 1/(2Q²)).)</p>`,
  s2_h: "Plug in the amplifier: the circuit brakes the cone",
  s2_p: "An amplifier holds the voltage, not the current. The voice coil has resistance R<sub>e</sub>, and when the cone moves, the coil cuts magnetic field lines and generates a back-voltage BL·x′ that fights the current. Put the circuit and the mechanics together and the damping term grows:",
  s2_note: "Input 2 V; m = 15 g, k = 1500 N/m, c = 1 N·s/m. Dashed: the same push with no back-voltage. A stronger magnet (bigger BL) or a lower-resistance coil brakes harder.",
  t_qms: "Qms (mechanical)", t_qes: "Qes (electrical)", t_qts: "Qts (total)",
  lg_v: "Voltage drive (with back-voltage)", lg_nb: "No back-voltage",
  s2_proof: `<h4>1. The circuit</h4><p>Kirchhoff's voltage law around the coil, ignoring its inductance for now: $$V=R_e\\,i+BL\\,x'.$$ The second term is the back-EMF: a wire of length L moving at speed x′ through field B. So $$i=\\frac{V-BL\\,x'}{R_e}.$$</p>
<h4>2. Substitute into the mechanics</h4>$$m\\,x''+c\\,x'+k\\,x=BL\\cdot\\frac{V-BL\\,x'}{R_e}\\;\\Longrightarrow\\;m\\,x''+\\Big(c+\\frac{(BL)^2}{R_e}\\Big)x'+k\\,x=\\frac{BL}{R_e}V.$$
<p>The motion is the same equation as section 1, with damping c + (BL)²/R<sub>e</sub>. The extra term is electromagnetic braking; in real woofers it is usually several times larger than c.</p>
<h4>3. The Q factors</h4><p>Splitting the damping into its two parts gives the numbers printed on every datasheet (Thiele–Small parameters):</p>
$$Q_{ms}=\\frac{\\omega_0 m}{c},\\qquad Q_{es}=\\frac{\\omega_0\\,m\\,R_e}{(BL)^2},\\qquad \\frac{1}{Q_{ts}}=\\frac{1}{Q_{ms}}+\\frac{1}{Q_{es}}.$$
<p>The last identity holds because Q is inversely proportional to damping, and the two dampings add.</p>`,
  s3_h: "From motion to sound: a real woofer",
  s3_p: "A cone pushing air acts like a piston. Far away, the sound pressure is proportional to the cone's acceleration, not its excursion. Plugging in the published parameters of a real 6.5-inch-class woofer, the Dayton Audio RS180-8:",
  s3_note: "Mounted in an infinitely large wall (how sensitivity is specified), listened to straight ahead. Cone break-up and beaming are not modelled, so above about 1 kHz read only the trend.",
  t_plat: "Model: flat level", t_spec: "Datasheet sensitivity", t_f3: "−3 dB point",
  lg_model: "Model", lg_spec: "Datasheet sensitivity",
  p_name: "Parameter", p_val: "Value",
  s3_proof: `<h4>1. Sound pressure of a piston</h4><p>For a piston of area S_d in a large wall, at low frequency and distance r on axis, acoustics gives $$p=\\frac{\\rho\\,S_d\\,a}{2\\pi r},$$ where ρ = 1.2 kg/m³ is air density and a is the cone's acceleration. (We take this result from acoustics here; deriving it is a later section.)</p>
<h4>2. Why the response is flat above resonance</h4><p>Above f₀ inertia dominates, so X ≈ F/(mω²) and the acceleration a = ω²X ≈ F/m does not depend on frequency. With F = BL·V/R<sub>e</sub>:</p>
$$a=\\frac{BL\\,V}{R_e\\,M_{ms}}=\\frac{7.82\\times2.83}{6.4\\times0.0179}\\approx193\\ \\text{m/s}^2,\\qquad p=\\frac{1.2\\times0.01247\\times193}{2\\pi}\\approx0.46\\ \\text{Pa}.$$
$$\\text{SPL}=20\\log_{10}\\frac{p}{20\\,\\mu\\text{Pa}}\\approx87.2\\ \\text{dB}\\quad(\\text{datasheet: }87.1\\ \\text{dB}).$$
<h4>3. Why it falls 12 dB per octave below resonance</h4><p>Below f₀ the spring dominates, X ≈ F/k, so a = ω²F/k. Halving the frequency divides a by 4, and 20 log₁₀ 4 ≈ 12 dB.</p>
<h4>4. Checking the datasheet against itself</h4>$$f_s=\\frac{1}{2\\pi\\sqrt{M_{ms}C_{ms}}}=\\frac{1}{2\\pi\\sqrt{0.0179\\times0.00112}}\\approx35.5\\ \\text{Hz},\\qquad Q_{es}=\\frac{2\\pi f_s M_{ms}R_e}{(BL)^2}\\approx0.418,$$
<p>matching the listed 35.7 Hz and 0.42. Inductance L<sub>e</sub> makes the coil's impedance R<sub>e</sub> + jωL<sub>e</sub> rise with frequency, so at high frequency less current flows and the curve rolls off.</p>`,
  nav4: "4 · Sealed box", nav5: "5 · Ported box",
  l_vb: "Box volume V<sub>b</sub>", l_fb: "Port tuning f<sub>b</sub>",
  t_fc: "Box resonance f<sub>c</sub>", t_qtc: "Q<sub>tc</sub>", t_f3s: "−3 dB point", t_f3v: "−3 dB, ported", t_f3c: "−3 dB, sealed (same box)", t_port: "Port length (5 cm tube)",
  lg_sealed: "Sealed box", lg_ib: "No box (infinite wall)", lg_vented: "Ported box", lg_sealed_same: "Sealed, same volume",
  s4_h: "Put it in a sealed box: air becomes a second spring",
  s4_p: "Behind the cone sits a closed box of air. When the cone moves out, the air behind it expands and its pressure drops, pulling the cone back; when the cone moves in, the air is squeezed and pushes back. The trapped air is a spring, added to the suspension. A stiffer total spring raises the resonance and sharpens the peak:",
  s4_note: "Same RS180-8, 2.83 V at 1 m. Shrink the box and watch the bass corner move up. Around 6 litres, Q<sub>tc</sub> reaches 0.707, the flattest possible curve with no bump.",
  s4_proof: `<h4>1. Air as a spring</h4><p>Sound is fast, so the air in the box has no time to exchange heat: it is compressed adiabatically, pV<sup>γ</sup> = const. A small volume change ΔV then changes pressure by $$\\Delta p=-\\gamma p_0\\frac{\\Delta V}{V_b}=-\\rho c^2\\frac{\\Delta V}{V_b},$$ using the speed of sound c² = γp₀/ρ.</p>
<p>The cone moving out by x enlarges the box by ΔV = S<sub>d</sub>x, and the pressure acts on the cone's area S<sub>d</sub>, so the restoring force is $$F=S_d\\,\\Delta p=-\\frac{\\rho c^2 S_d^2}{V_b}\\,x\\quad\\Longrightarrow\\quad k_{box}=\\frac{\\rho c^2 S_d^2}{V_b}.$$</p>
<h4>2. What V<sub>as</sub> means</h4><p>Datasheets describe the suspension's softness as V<sub>as</sub>, the volume of air that would be exactly as stiff: k = ρc²S<sub>d</sub>²/V<sub>as</sub>. Check with the RS180-8: ρc²S<sub>d</sub>²C<sub>ms</sub> = 1.2 × 343² × 0.01247² × 0.00112 ≈ 24.6 L, matching the listed 0.86 ft³ = 24.4 L. So $$k_{total}=k\\Big(1+\\frac{V_{as}}{V_b}\\Big).$$</p>
<h4>3. New resonance and Q</h4><p>The mass and the damping are unchanged, only k grows. Since f ∝ √k and Q = ω₀m/(damping) ∝ √k,</p>
$$f_c=f_s\\sqrt{1+\\alpha},\\qquad Q_{tc}=Q_{ts}\\sqrt{1+\\alpha},\\qquad \\alpha=\\frac{V_{as}}{V_b}.$$
<h4>4. The curve</h4><p>Pressure follows acceleration, so relative to the flat level the response is the second-order high-pass $$G(f)=\\frac{s^2}{s^2+s/Q_{tc}+1},\\qquad s=j\\frac{f}{f_c}.$$ Q<sub>tc</sub> = 1/√2 ≈ 0.707 gives the flattest curve; for the RS180-8 that needs α = (0.707/0.31)² − 1 ≈ 4.2, a box of about 5.8 L.</p>
<p>Example: in 0.25 ft³ (7.1 L), α = 3.44, so f<sub>c</sub> = 35.7 × √4.44 ≈ 75 Hz and Q<sub>tc</sub> ≈ 0.65, giving −3 dB at about 82 Hz. (Parts Express lists 108 Hz for this box; we could not reproduce that figure from the standard formula.)</p>`,
  s5_h: "Cut a hole: the ported box",
  s5_p: "Add a tube to the box and the plug of air inside the tube becomes a second mass, bouncing on the spring of the box air. That pair resonates at the tuning frequency f<sub>b</sub>. Near f<sub>b</sub> the port does most of the work and the cone barely moves, so the bass reaches lower than a sealed box of the same size:",
  s5_note: "Same driver, 2.83 V at 1 m, box losses Q<sub>L</sub> = 7. Below f<sub>b</sub> the port and the cone push against each other, so the bass falls off a cliff: 24 dB per octave instead of 12.",
  s5_proof: `<h4>1. The port is a Helmholtz resonator</h4><p>The air in a tube of area S<sub>p</sub> and effective length L<sub>eff</sub> has mass M<sub>p</sub> = ρS<sub>p</sub>L<sub>eff</sub>. By the argument of section 4, the box air acts on it as a spring ρc²S<sub>p</sub>²/V<sub>b</sub>. Mass on a spring:</p>
$$f_b=\\frac{1}{2\\pi}\\sqrt{\\frac{\\rho c^2 S_p^2/V_b}{\\rho S_p L_{eff}}}=\\frac{c}{2\\pi}\\sqrt{\\frac{S_p}{V_b\\,L_{eff}}}.$$
<p>Solving for the length, and subtracting the end corrections (the air just outside each end moves too, about 1.46 r in total): $$L=\\frac{c^2 S_p}{(2\\pi f_b)^2 V_b}-1.46\\,r.$$</p>
<h4>2. Two masses sharing one spring</h4><p>Let x be the cone's outward motion and y the port air's outward motion. The box gains volume S<sub>d</sub>x − S<sub>p</sub>y, so its pressure changes by Δp = −ρc²(S<sub>d</sub>x − S<sub>p</sub>y)/V<sub>b</sub>, and</p>
$$m\\,x''+d\\,x'+k\\,x=F+S_d\\,\\Delta p,\\qquad M_p\\,y''+r\\,y'=S_p\\,\\Delta p.$$
<p>The sound comes from both: the total outward volume acceleration S<sub>d</sub>x″ + S<sub>p</sub>y″.</p>
<h4>3. The result</h4><p>Solving the pair for a sine wave (the same guess-and-match as section 1, with four unknowns) gives a fourth-order high-pass. In Thiele and Small's normalised form, with h = f<sub>b</sub>/f<sub>s</sub>, α = V<sub>as</sub>/V<sub>b</sub>, box losses Q<sub>L</sub>, and s = jf/√(f<sub>s</sub>f<sub>b</sub>):</p>
$$G=\\frac{s^4}{s^4+a_1s^3+a_2s^2+a_3s+1},\\quad a_1=\\frac{Q_L+hQ_{ts}}{\\sqrt h\\,Q_LQ_{ts}},\\quad a_2=\\frac{h+(\\alpha+1+h^2)Q_LQ_{ts}}{h\\,Q_LQ_{ts}},\\quad a_3=\\frac{hQ_L+Q_{ts}}{\\sqrt h\\,Q_LQ_{ts}}.$$
<p>Far below f<sub>b</sub>, G ≈ s⁴: halving the frequency divides the output by 16, which is 24 dB per octave.</p>
<p>Example: in 0.45 ft³ (12.7 L) tuned to 40 Hz, the model gives −3 dB at about 49 Hz. Parts Express lists 48 Hz for this volume.</p>`,
  nav6: "6 · Max loudness", nav0: "Start", title: "Piston Lab — deriving a loudspeaker from F = ma", desc: "A loudspeaker built up from first principles: a mass on a spring, an electric circuit, and a piston pushing air. Interactive sliders and the math, proved, in every section.", vid_cap: "A cutaway of a 6.5-inch woofer: cone, dust cap and voice coil move as one piece, while the rubber surround and the spider stretch to let them. The stroke is exaggerated to 9 mm for visibility; this driver's real limit is 6 mm (section 6).", pg_prev: "Previous", pg_next: "Next",
  l_pw: "Amplifier power (8 Ω)", l_vbs: "Sealed box V<sub>b</sub>", l_vbv: "Ported box V<sub>b</sub>",
  t_m40s: "Max at 40 Hz, sealed", t_m40v: "Max at 40 Hz, ported", t_xfb: "Ported cone travel at f<sub>b</sub>", t_cross: "Below this, sealed wins",
  lg_xline: "Cone alone at X<sub>max</sub>", lg_xmax: "X<sub>max</sub> = 6 mm", ax_xmm: "Cone travel at full power (mm)",
  s6_h: "How loud can it go? The excursion limit",
  s6_p: "The cone can only travel so far. The RS180-8 is rated for X<sub>max</sub> = 6 mm each way; push further and the voice coil leaves the magnet gap and the sound distorts. Section 3 says the sound pressure follows the cone's acceleration, and acceleration is ω²X. So at low frequency, where ω is small, the same loudness needs a much bigger swing. Put X = X<sub>max</sub> into section 3 and you get the ceiling for a cone working alone:",
  s6_note: "Each curve is the lower of two ceilings at every frequency: the amplifier runs out of voltage, or the cone reaches X<sub>max</sub>. Sound pressure at 1 m, half space. Near f<sub>b</sub> the ported box goes well above the grey line, because the port, not the cone, is making the sound.",
  s6_note2: "How far the cone moves when the amplifier gives everything it has. The ported cone nearly stops at f<sub>b</sub>, then swings wildly below it, because the box air no longer holds it back. That is why ported speakers are usually sold with a filter that cuts the deep bass under f<sub>b</sub>. Model limits: voice-coil heating and the nonlinear suspension are ignored, and the two-mass model here agrees with section 5's formula to within about 0.5 dB.",
  s6_proof: `<h4>1. The ceiling for a cone working alone</h4><p>From section 3, p = ρS<sub>d</sub>a/(2πr). For a sine wave a = ω²X, so at X = X<sub>max</sub>:</p>
$$L_{max}=20\\log_{10}\\frac{\\rho S_d\\,\\omega^2 X_{max}}{2\\pi r\\,p_{ref}},\\qquad p_{ref}=20\\ \\mu\\text{Pa}.$$
<p>Halving f divides ω² by 4, which is 12 dB per octave. In a sealed box all the sound comes from the cone, so this line does not depend on the box size at all. A smaller box only means you need more voltage to reach it.</p>
<h4>2. Two ceilings</h4><p>Everything in the model is linear, so the cone travel is the voltage times a fixed number at each frequency: X = V·H(f), and the sound level is L<sub>1V</sub>(f) + 20 log<sub>10</sub>V. The voltage is capped twice. An amplifier of power P into a nominal 8 Ω gives at most V<sub>amp</sub> = √(8P), and the cone allows at most X<sub>max</sub>/|H(f)|. So</p>
$$L_{max}(f)=L_{1V}(f)+20\\log_{10}\\min\\!\\Big(\\sqrt{8P},\\ \\frac{X_{max}}{|H(f)|}\\Big).$$
<h4>3. Why the ported cone stands still at f<sub>b</sub></h4><p>Write the port air's motion as Z, in units of cone travel (port volume moved divided by S<sub>d</sub>). The box air is a spring of stiffness k<sub>b</sub> = αk (section 4) pushing on both: its force is −k<sub>b</sub>(X + Z). With port mass M = k<sub>b</sub>/ω<sub>b</sub>² and port losses r = ω<sub>b</sub>M/Q<sub>L</sub>, a sine input gives two equations:</p>
$$\\begin{pmatrix}k+k_b-m\\omega^2+j\\omega c_t & k_b\\\\ k_b & k_b-M\\omega^2+j\\omega r\\end{pmatrix}\\begin{pmatrix}X\\\\ Z\\end{pmatrix}=\\begin{pmatrix}BL\\,V/R_e\\\\ 0\\end{pmatrix}.$$
<p>At ω = ω<sub>b</sub> the bottom-right entry is k<sub>b</sub> − k<sub>b</sub> = 0 (apart from the small loss term), so the second row reads k<sub>b</sub>X ≈ 0: the cone barely moves while the port does the work. The sound comes from X + Z together.</p>
<p>Example, 50 W: at 40 Hz the sealed 7.1 L box tops out at about 92.6 dB and the ported 12.7 L box at 98.5 dB. At 20 Hz it flips: 81.0 dB sealed against 71.8 dB ported, because the ported cone would have to swing 13 mm.</p>`,
  next_h: "Coming next",
  next_p: "Measuring real speakers with a phone: a frequency sweep and a Fourier transform, to check these curves against reality.",
  foot: "Woofer parameters as published by",
},
zh: {
  nav1: "1 · 弹簧上的质量", nav2: "2 · 电路", nav3: "3 · 声音",
  kick: "从 F = ma 推出一个喇叭",
  h1: "喇叭的声音为什么是这个样子？",
  lead: "低音喇叭就是一个挂在弹簧上的质量，被磁场里的导线推着，像活塞一样推空气。几步高中物理，就能把这句话变成真实规格书上印的那条曲线。每一节末尾都有数学证明。",
  proof: "∑ 数学证明",
  s1_h: "弹簧上的质量，被磁铁推着",
  s1_p: "纸盆的质量是 m。纸盆边缘的橡胶折环和后面的定心支片像弹簧（硬度 k），空气和材料摩擦像阻尼（c），磁隙里的音圈受力 BL·i。用牛顿第二定律，得到一条方程：",
  s1_note: "电流固定为 0.3 A 正弦波，BL = 6 T·m。拖动滑块：纸盆越重或弹簧越软，共振峰越往低频走；阻尼越大，峰越平。",
  t_f0: "共振频率 f₀", t_xpk: "共振时振幅", t_q: "尖锐程度 Q",
  l_m: "振动质量 m", l_k: "弹簧硬度 k", l_c: "阻尼 c", l_bl: "磁力系数 BL", l_re: "音圈电阻 R<sub>e</sub>", l_v: "输入电压", l_le: "计入音圈电感 L<sub>e</sub> = 0.73 mH",
  ax_f: "频率 (Hz)", ax_x: "振幅 (mm)", ax_spl: "声压级 (dB，1 米)",
  s1_proof: `<h4>1. 受力</h4><p>x 表示纸盆位移，向外为正。弹簧往回拉（−kx），阻尼跟速度反向（−cx′），音圈推力 BL·i。牛顿第二定律：$$m\\,x''=-k\\,x-c\\,x'+BL\\,i(t).$$</p>
<h4>2. 正弦驱动下的稳态</h4><p>电流 i = I cos ωt。猜纸盆也按同一个频率振动：x = A cos ωt + B sin ωt。于是 x″ = −ω²x，x′ = −Aω sin ωt + Bω cos ωt。代入方程，让 cos 和 sin 前面的系数分别相等（记 D = k − mω²，E = cω，F = BL·I）：</p>
$$D\\,A+E\\,B=F,\\qquad D\\,B-E\\,A=0.$$
<p>解出 A = DF/(D²+E²)，B = EF/(D²+E²)，所以振幅是</p>
$$X=\\sqrt{A^2+B^2}=\\frac{BL\\,I}{\\sqrt{(k-m\\omega^2)^2+(c\\,\\omega)^2}}.$$
<h4>3. 共振</h4><p>弹簧项和惯性项正好抵消（k = mω²）时，分母最小。由此定义</p>
$$\\omega_0=\\sqrt{k/m},\\qquad f_0=\\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}},\\qquad Q=\\frac{\\omega_0 m}{c}.$$
<p>在 ω₀ 处振幅是 F/(cω₀)，只剩阻尼在限制它。ω₀ 以下弹簧说了算（X ≈ F/k），以上惯性说了算（X ≈ F/(mω²)）。（有阻尼时，振幅的精确峰值略低一点，在 ω₀√(1 − 1/(2Q²)) 处。）</p>`,
  s2_h: "接上功放：电路给纸盆踩刹车",
  s2_p: "功放输出的是固定电压，不是固定电流。音圈有电阻 R<sub>e</sub>；纸盆一动，音圈切割磁感线，产生反电动势 BL·x′，跟电流对着干。把电路和力学合在一起，阻尼项变大了：",
  s2_note: "输入 2 V；m = 15 g，k = 1500 N/m，c = 1 N·s/m。虚线：同样的推力但没有反电动势。磁铁越强（BL 越大）或音圈电阻越小，刹车越狠。",
  t_qms: "Qms（机械）", t_qes: "Qes（电磁）", t_qts: "Qts（总）",
  lg_v: "电压驱动（有反电动势）", lg_nb: "没有反电动势",
  s2_proof: `<h4>1. 电路</h4><p>绕音圈一圈用基尔霍夫电压定律，先忽略电感：$$V=R_e\\,i+BL\\,x'.$$ 第二项是反电动势：长 L 的导线以速度 x′ 穿过磁场 B。所以 $$i=\\frac{V-BL\\,x'}{R_e}.$$</p>
<h4>2. 代回力学方程</h4>$$m\\,x''+c\\,x'+k\\,x=BL\\cdot\\frac{V-BL\\,x'}{R_e}\\;\\Longrightarrow\\;m\\,x''+\\Big(c+\\frac{(BL)^2}{R_e}\\Big)x'+k\\,x=\\frac{BL}{R_e}V.$$
<p>运动方程和第 1 节一样，只是阻尼变成 c + (BL)²/R<sub>e</sub>。多出来的这项就是电磁刹车；真实低音喇叭里，它通常比 c 大好几倍。</p>
<h4>3. Q 值</h4><p>把阻尼拆成两部分，就得到每份规格书上都印的数字（Thiele–Small 参数）：</p>
$$Q_{ms}=\\frac{\\omega_0 m}{c},\\qquad Q_{es}=\\frac{\\omega_0\\,m\\,R_e}{(BL)^2},\\qquad \\frac{1}{Q_{ts}}=\\frac{1}{Q_{ms}}+\\frac{1}{Q_{es}}.$$
<p>最后一个等式成立，是因为 Q 和阻尼成反比，而两种阻尼直接相加。</p>`,
  s3_h: "从振动到声音：一只真实的低音单元",
  s3_p: "纸盆推空气，就像一个活塞。在远处，声压跟纸盆的加速度成正比，而不是跟振幅成正比。把一只真实的 6.5 寸级低音单元 Dayton Audio RS180-8 的公开参数代进去：",
  s3_note: "假设装在无限大的墙上（规格书的灵敏度就是这样测的），在正前方听。没有计入纸盆的高频分割振动和指向性，所以 1 kHz 以上只看趋势。",
  t_plat: "模型：平坦段", t_spec: "规格书灵敏度", t_f3: "−3 dB 低频点",
  lg_model: "模型", lg_spec: "规格书灵敏度",
  p_name: "参数", p_val: "数值",
  s3_proof: `<h4>1. 活塞的声压</h4><p>面积为 S_d 的活塞装在大墙上，低频、轴线上距离 r 处，声学给出 $$p=\\frac{\\rho\\,S_d\\,a}{2\\pi r},$$ 其中 ρ = 1.2 kg/m³ 是空气密度，a 是纸盆加速度。（这个结论这里直接借用声学的结果，推导留到后面一节。）</p>
<h4>2. 为什么共振以上是平的</h4><p>f₀ 以上惯性说了算，X ≈ F/(mω²)，所以加速度 a = ω²X ≈ F/m，跟频率无关。代入 F = BL·V/R<sub>e</sub>：</p>
$$a=\\frac{BL\\,V}{R_e\\,M_{ms}}=\\frac{7.82\\times2.83}{6.4\\times0.0179}\\approx193\\ \\text{m/s}^2,\\qquad p=\\frac{1.2\\times0.01247\\times193}{2\\pi}\\approx0.46\\ \\text{Pa}.$$
$$\\text{SPL}=20\\log_{10}\\frac{p}{20\\,\\mu\\text{Pa}}\\approx87.2\\ \\text{dB}\\quad(\\text{规格书：}87.1\\ \\text{dB}).$$
<h4>3. 为什么共振以下每个八度掉 12 dB</h4><p>f₀ 以下弹簧说了算，X ≈ F/k，所以 a = ω²F/k。频率减半，加速度变成四分之一，20 log₁₀ 4 ≈ 12 dB。</p>
<h4>4. 用规格书自己验算自己</h4>$$f_s=\\frac{1}{2\\pi\\sqrt{M_{ms}C_{ms}}}=\\frac{1}{2\\pi\\sqrt{0.0179\\times0.00112}}\\approx35.5\\ \\text{Hz},\\qquad Q_{es}=\\frac{2\\pi f_s M_{ms}R_e}{(BL)^2}\\approx0.418,$$
<p>和标称的 35.7 Hz、0.42 吻合。电感 L<sub>e</sub> 让音圈的阻抗 R<sub>e</sub> + jωL<sub>e</sub> 随频率升高，高频时电流变小，曲线就往下掉。</p>`,
  nav4: "4 · 密封箱", nav5: "5 · 开孔箱",
  l_vb: "箱体容积 V<sub>b</sub>", l_fb: "倒相管调谐 f<sub>b</sub>",
  t_fc: "箱内共振 f<sub>c</sub>", t_qtc: "Q<sub>tc</sub>", t_f3s: "−3 dB 低频点", t_f3v: "−3 dB，开孔箱", t_f3c: "−3 dB，同容积密封箱", t_port: "倒相管长度（直径 5 cm）",
  lg_sealed: "密封箱", lg_ib: "不装箱（无限大墙）", lg_vented: "开孔箱", lg_sealed_same: "同容积密封箱",
  s4_h: "装进密封箱：空气变成第二根弹簧",
  s4_p: "纸盆后面是一箱封闭的空气。纸盆往外走，后面的空气膨胀、压强变小，把纸盆往回拉；纸盆往里走，空气被压缩，往外顶。箱里的空气就是一根弹簧，叠加在悬挂系统上。总弹簧变硬，共振频率升高，峰也变尖：",
  s4_note: "同一只 RS180-8，2.83 V、1 米。把箱子缩小，低频拐点就往上走。大约 6 升时 Q<sub>tc</sub> 到 0.707，这是没有鼓包的最平曲线。",
  s4_proof: `<h4>1. 空气是弹簧</h4><p>声音变化很快，箱里的空气来不及和外界交换热量，是绝热压缩：pV<sup>γ</sup> = 常数。体积变化 ΔV 引起的压强变化是 $$\\Delta p=-\\gamma p_0\\frac{\\Delta V}{V_b}=-\\rho c^2\\frac{\\Delta V}{V_b},$$ 这里用了声速公式 c² = γp₀/ρ。</p>
<p>纸盆向外移动 x，箱子体积变大 ΔV = S<sub>d</sub>x，压强作用在纸盆面积 S<sub>d</sub> 上，所以回复力是 $$F=S_d\\,\\Delta p=-\\frac{\\rho c^2 S_d^2}{V_b}\\,x\\quad\\Longrightarrow\\quad k_{box}=\\frac{\\rho c^2 S_d^2}{V_b}.$$</p>
<h4>2. V<sub>as</sub> 是什么意思</h4><p>规格书用 V<sub>as</sub> 描述悬挂有多软：它是「硬度和悬挂一样的那么多空气」的体积，k = ρc²S<sub>d</sub>²/V<sub>as</sub>。用 RS180-8 验算：ρc²S<sub>d</sub>²C<sub>ms</sub> = 1.2 × 343² × 0.01247² × 0.00112 ≈ 24.6 升，和标称的 0.86 立方英尺 = 24.4 升吻合。所以 $$k_{total}=k\\Big(1+\\frac{V_{as}}{V_b}\\Big).$$</p>
<h4>3. 新的共振频率和 Q</h4><p>质量和阻尼都没变，只有 k 变大。因为 f ∝ √k，Q = ω₀m/阻尼 ∝ √k，</p>
$$f_c=f_s\\sqrt{1+\\alpha},\\qquad Q_{tc}=Q_{ts}\\sqrt{1+\\alpha},\\qquad \\alpha=\\frac{V_{as}}{V_b}.$$
<h4>4. 曲线</h4><p>声压跟着加速度走，相对于平坦段，响应是二阶高通 $$G(f)=\\frac{s^2}{s^2+s/Q_{tc}+1},\\qquad s=j\\frac{f}{f_c}.$$ Q<sub>tc</sub> = 1/√2 ≈ 0.707 时曲线最平；RS180-8 要做到这点需要 α = (0.707/0.31)² − 1 ≈ 4.2，箱子大约 5.8 升。</p>
<p>例子：0.25 立方英尺（7.1 升）的箱子，α = 3.44，f<sub>c</sub> = 35.7 × √4.44 ≈ 75 Hz，Q<sub>tc</sub> ≈ 0.65，−3 dB 点约 82 Hz。（Parts Express 给这个箱子标的是 108 Hz，用标准公式我们没能算出这个数。）</p>`,
  s5_h: "开一个孔：开孔箱（倒相箱）",
  s5_p: "给箱子装一根管子，管子里那段空气就成了第二个质量，在箱内空气这根弹簧上来回弹。这一对会在调谐频率 f<sub>b</sub> 共振。在 f<sub>b</sub> 附近主要是管子在出力，纸盆几乎不动，所以同样大小的箱子，低音能比密封箱下得更低：",
  s5_note: "同一只喇叭，2.83 V、1 米，箱体损耗 Q<sub>L</sub> = 7。低于 f<sub>b</sub> 时管子和纸盆互相抵消，低音像掉下悬崖：每个八度掉 24 dB，而不是 12 dB。",
  s5_proof: `<h4>1. 倒相管是一个亥姆霍兹共鸣器</h4><p>截面积 S<sub>p</sub>、有效长度 L<sub>eff</sub> 的管子里，空气质量 M<sub>p</sub> = ρS<sub>p</sub>L<sub>eff</sub>。按第 4 节同样的道理，箱内空气对它的弹簧硬度是 ρc²S<sub>p</sub>²/V<sub>b</sub>。弹簧上的质量：</p>
$$f_b=\\frac{1}{2\\pi}\\sqrt{\\frac{\\rho c^2 S_p^2/V_b}{\\rho S_p L_{eff}}}=\\frac{c}{2\\pi}\\sqrt{\\frac{S_p}{V_b\\,L_{eff}}}.$$
<p>反解出长度，再减去端口修正（管口外面紧挨着的空气也跟着动，两端合计约 1.46 r）：$$L=\\frac{c^2 S_p}{(2\\pi f_b)^2 V_b}-1.46\\,r.$$</p>
<h4>2. 两个质量共用一根弹簧</h4><p>记纸盆向外位移 x，管内空气向外位移 y。箱子体积增加 S<sub>d</sub>x − S<sub>p</sub>y，压强变化 Δp = −ρc²(S<sub>d</sub>x − S<sub>p</sub>y)/V<sub>b</sub>，于是</p>
$$m\\,x''+d\\,x'+k\\,x=F+S_d\\,\\Delta p,\\qquad M_p\\,y''+r\\,y'=S_p\\,\\Delta p.$$
<p>声音来自两者：总的向外体积加速度 S<sub>d</sub>x″ + S<sub>p</sub>y″。</p>
<h4>3. 结果</h4><p>对正弦输入解这一对方程（和第 1 节一样先猜后对系数，只是有四个未知数），得到一个四阶高通。用 Thiele 和 Small 的归一化写法，h = f<sub>b</sub>/f<sub>s</sub>，α = V<sub>as</sub>/V<sub>b</sub>，箱体损耗 Q<sub>L</sub>，s = jf/√(f<sub>s</sub>f<sub>b</sub>)：</p>
$$G=\\frac{s^4}{s^4+a_1s^3+a_2s^2+a_3s+1},\\quad a_1=\\frac{Q_L+hQ_{ts}}{\\sqrt h\\,Q_LQ_{ts}},\\quad a_2=\\frac{h+(\\alpha+1+h^2)Q_LQ_{ts}}{h\\,Q_LQ_{ts}},\\quad a_3=\\frac{hQ_L+Q_{ts}}{\\sqrt h\\,Q_LQ_{ts}}.$$
<p>远低于 f<sub>b</sub> 时 G ≈ s⁴：频率减半，输出变成十六分之一，也就是每个八度掉 24 dB。</p>
<p>例子：0.45 立方英尺（12.7 升）、调谐到 40 Hz，模型给出 −3 dB 点约 49 Hz。Parts Express 对这个容积标的是 48 Hz。</p>`,
  nav6: "6 · 最大音量", nav0: "开场", title: "Piston Lab — 从 F = ma 推出一个喇叭", desc: "从第一性原理推出一个喇叭：弹簧上的质量、一个电路、一个推空气的活塞。共振、电压驱动、声压、密封箱、开孔箱、最大音量，每节都有交互滑块和数学证明。", vid_cap: "6.5 寸低音喇叭剖面：纸盆、防尘帽和音圈作为一个整体前后推，外圈的橡胶折环和下面的定心支片被拉伸、压扁来配合它。为了看得清楚，行程夸张到了 9 毫米；这只喇叭真实的极限是 6 毫米（见第 6 节）。", pg_prev: "上一节", pg_next: "下一节",
  l_pw: "功放功率（8 Ω）", l_vbs: "密封箱 V<sub>b</sub>", l_vbv: "开孔箱 V<sub>b</sub>",
  t_m40s: "40 Hz 最大声压，密封箱", t_m40v: "40 Hz 最大声压，开孔箱", t_xfb: "开孔箱在 f<sub>b</sub> 的纸盆行程", t_cross: "低于这个频率密封箱更响",
  lg_xline: "纸盆单独出声、走到 X<sub>max</sub>", lg_xmax: "X<sub>max</sub> = 6 mm", ax_xmm: "满功率时纸盆行程 (mm)",
  s6_h: "最大能放多大声：纸盆行程的极限",
  s6_p: "纸盆能走的距离是有限的。RS180-8 标的 X<sub>max</sub> 是单边 6 毫米，再往外推，音圈就跑出磁隙，声音开始失真。第 3 节说声压跟着纸盆的加速度走，而加速度等于 ω²X。所以频率越低、ω 越小，要同样响就得摆得越远。把 X = X<sub>max</sub> 代进第 3 节的公式，就得到纸盆单独出声时的天花板：",
  s6_note: "每条曲线在每个频率上取两个天花板里较低的那个：要么功放电压用完了，要么纸盆走到了 X<sub>max</sub>。声压按 1 米、半空间计算。在 f<sub>b</sub> 附近开孔箱远远高出灰线，因为这时出声的主要是管子，不是纸盆。",
  s6_note2: "功放开到最大时纸盆走多远。开孔箱的纸盆在 f<sub>b</sub> 几乎停住，低于 f<sub>b</sub> 却猛摆，因为箱内空气不再拦着它。这就是为什么开孔音箱一般要配一个滤波器，把 f<sub>b</sub> 以下的超低音切掉。模型的局限：没算音圈发热，也没算悬挂的非线性；这里用的两质量模型和第 5 节的公式相差大约 0.5 dB 以内。",
  s6_proof: `<h4>1. 纸盆单独出声时的天花板</h4><p>第 3 节：p = ρS<sub>d</sub>a/(2πr)。正弦运动时 a = ω²X，所以 X = X<sub>max</sub> 时：</p>
$$L_{max}=20\\log_{10}\\frac{\\rho S_d\\,\\omega^2 X_{max}}{2\\pi r\\,p_{ref}},\\qquad p_{ref}=20\\ \\mu\\text{Pa}.$$
<p>频率减半，ω² 变成四分之一，也就是每个八度掉 12 dB。密封箱里所有声音都来自纸盆，所以这条线和箱子大小完全无关。箱子小只意味着要更大的电压才能顶到这条线。</p>
<h4>2. 两个天花板</h4><p>模型里一切都是线性的，所以在每个频率上，纸盆行程等于电压乘一个固定的数：X = V·H(f)，声压级是 L<sub>1V</sub>(f) + 20 log<sub>10</sub>V。电压有两个上限：功率 P 的功放接标称 8 Ω，最多给 V<sub>amp</sub> = √(8P)；纸盆最多允许 X<sub>max</sub>/|H(f)|。所以</p>
$$L_{max}(f)=L_{1V}(f)+20\\log_{10}\\min\\!\\Big(\\sqrt{8P},\\ \\frac{X_{max}}{|H(f)|}\\Big).$$
<h4>3. 为什么开孔箱的纸盆在 f<sub>b</sub> 停住</h4><p>把管内空气的运动记作 Z，单位换算成纸盆行程（管子推动的空气体积除以 S<sub>d</sub>）。箱内空气是一根硬度 k<sub>b</sub> = αk 的弹簧（第 4 节），同时顶着两者，力是 −k<sub>b</sub>(X + Z)。管内空气质量 M = k<sub>b</sub>/ω<sub>b</sub>²，管子损耗 r = ω<sub>b</sub>M/Q<sub>L</sub>。对正弦输入得到两条方程：</p>
$$\\begin{pmatrix}k+k_b-m\\omega^2+j\\omega c_t & k_b\\\\ k_b & k_b-M\\omega^2+j\\omega r\\end{pmatrix}\\begin{pmatrix}X\\\\ Z\\end{pmatrix}=\\begin{pmatrix}BL\\,V/R_e\\\\ 0\\end{pmatrix}.$$
<p>当 ω = ω<sub>b</sub> 时，右下角那一项是 k<sub>b</sub> − k<sub>b</sub> = 0（只剩很小的损耗项），第二行就变成 k<sub>b</sub>X ≈ 0：纸盆几乎不动，活都让管子干了。声音来自 X + Z 两者合起来。</p>
<p>例子，50 瓦：40 Hz 时 7.1 升密封箱最多约 92.6 dB，12.7 升开孔箱 98.5 dB。到 20 Hz 反过来：密封箱 81.0 dB，开孔箱只有 71.8 dB，因为开孔箱的纸盆得摆 13 毫米。</p>`,
  next_h: "接下来",
  next_p: "用手机测真实喇叭：扫频录音加傅里叶变换，拿真实测量来检验这些曲线。",
  foot: "喇叭参数来自",
},
};
