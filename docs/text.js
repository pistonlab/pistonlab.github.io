window.TEXT = {
en: {
  nav1: "1 · Mass on a spring", nav2: "2 · The circuit", nav3: "3 · Sound",
  kick: "A loudspeaker, from F = ma",
  h1: "Why does a speaker sound the way it does?",
  lead: "A woofer is a mass on a spring, pushed by a wire in a magnet, pushing air like a piston. Three steps of high-school physics turn that sentence into the curve printed on a real datasheet — and every section ends with the math, proved.",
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
  next_h: "Coming next",
  next_p: "Measuring real speakers with a phone: a frequency sweep and a Fourier transform. Then: what a sealed box and a ported box do to the bass.",
  foot: "Woofer parameters as published by",
},
zh: {
  nav1: "1 · 弹簧上的质量", nav2: "2 · 电路", nav3: "3 · 声音",
  kick: "从 F = ma 推出一个喇叭",
  h1: "喇叭的声音为什么是这个样子？",
  lead: "低音喇叭就是一个挂在弹簧上的质量，被磁场里的导线推着，像活塞一样推空气。三步高中物理，就能把这句话变成真实规格书上印的那条曲线。每一节末尾都有数学证明。",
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
  next_h: "接下来",
  next_p: "用手机测真实喇叭：扫频录音加傅里叶变换。然后：密封箱和开孔箱分别怎么改变低音。",
  foot: "喇叭参数来自",
},
};
