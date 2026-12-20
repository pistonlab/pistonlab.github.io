(() => {
  const $ = (id) => document.getElementById(id);
  const qlang = new URLSearchParams(location.search).get("lang");
  let lang = ["en", "zh"].includes(qlang) ? qlang : localStorage.getItem("pl-lang") || (navigator.language.startsWith("zh") ? "zh" : "en");
  const t = (k) => TEXT[lang][k];
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const FS = (lo, hi, n) => Array.from({ length: n + 1 }, (_, i) => lo * Math.pow(hi / lo, i / n));
  const TICKS = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000];

  // complex helpers [re, im]
  const cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };

  // RS180-8, as published by Parts Express
  const W = { Mms: 0.0179, Cms: 0.00112, Re: 6.4, BL: 7.82, Sd: 0.01247, Qms: 1.22, Le: 0.73e-3, fs: 35.7, Qes: 0.42, Qts: 0.31, sens: 87.1 };
  W.k = 1 / W.Cms; W.c = Math.sqrt(W.k / W.Mms) * W.Mms / W.Qms;
  function spl(f, V, le) {
    const w = 2 * Math.PI * f, Z = [W.Re, le ? w * W.Le : 0];
    const F = cdiv([W.BL * V, 0], Z), ce = cdiv([W.BL * W.BL, 0], Z);
    const X = cdiv(F, [W.k - W.Mms * w * w - w * ce[1], w * (W.c + ce[0])]);
    const a = w * w * Math.hypot(X[0], X[1]);
    return 20 * Math.log10((1.2 * W.Sd * a) / (2 * Math.PI) / 2e-5);
  }
  const X1 = (f, m, k, c, F) => { const w = 2 * Math.PI * f; return (1000 * F) / Math.sqrt((k - m * w * w) ** 2 + (c * w) ** 2); };

  function chart(id, yTitle, sets, xmax) {
    const tc = css("--ink2"), gc = css("--line");
    return new Chart($(id), {
      type: "line", data: { datasets: sets.map((s) => Object.assign({ data: [], pointRadius: 0, borderWidth: 2, tension: 0 }, s)) },
      options: { animation: false, responsive: true, maintainAspectRatio: false, parsing: false,
        plugins: { legend: { display: sets.length > 1, labels: { color: tc, boxHeight: 2 } },
          tooltip: { mode: "index", intersect: false, callbacks: { title: (it) => Math.round(it[0].parsed.x) + " Hz", label: (it) => (it.dataset.label ? it.dataset.label + ": " : "") + it.parsed.y.toFixed(yTitle === "ax_x" ? 2 : 1) } } },
        scales: { x: { type: "logarithmic", min: 10, max: xmax, title: { display: true, text: t("ax_f"), color: tc }, grid: { color: gc }, ticks: { color: tc, autoSkip: false, callback: (v) => (TICKS.includes(v) ? v : "") } },
          y: { title: { display: true, text: t(yTitle), color: tc }, grid: { color: gc }, ticks: { color: tc } } } },
    });
  }
  function slider(box, key, min, max, step, val, fmt, on) {
    const id = box.id + key;
    box.insertAdjacentHTML("beforeend", `<span data-i18n="${key}"></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><b id="${id}o"></b>`);
    const el = $(id); el.addEventListener("input", () => { $(id + "o").textContent = fmt(+el.value); on(); });
    $(id + "o").textContent = fmt(+el.value); return () => +el.value;
  }
  function tiles(box, keys) { box.innerHTML = keys.map((k) => `<div class="tile"><span data-i18n="${k}"></span><b id="${box.id}${k}"></b></div>`).join(""); return (k, v) => ($(box.id + k).textContent = v); }

  // box responses, relative to the flat level (dB)
  const VAS = 24.35, RHO = 1.2, C0 = 343;
  const cabs = (re, im) => Math.hypot(re, im);
  function sealedDb(f, Vb) { const a = Vb ? VAS / Vb : 0, fc = W.fs * Math.sqrt(1 + a), Q = W.Qts * Math.sqrt(1 + a), u = f / fc;
    return 20 * Math.log10((u * u) / cabs(1 - u * u, u / Q)); }
  function ventedDb(f, Vb, fb, QL = 7) { const a = VAS / Vb, h = fb / W.fs, Qt = W.Qts, sh = Math.sqrt(h);
    const a1 = (QL + h * Qt) / (sh * QL * Qt), a2 = (h + (a + 1 + h * h) * QL * Qt) / (h * QL * Qt), a3 = (h * QL + Qt) / (sh * QL * Qt), u = f / (W.fs * sh);
    // s = ju: s^4 = u^4, s^3 = -j u^3, s^2 = -u^2, s = j u
    return 20 * Math.log10(u ** 4 / cabs(u ** 4 - a2 * u * u + 1, -a1 * u ** 3 + a3 * u)); }
  const f3of = (fn) => { for (let f = 10; f < 500; f *= 1.002) if (fn(f) >= -3) return f; return NaN; };
  const portLen = (Vb, fb, d = 0.05) => { const r = d / 2, Sp = Math.PI * r * r; return (C0 * C0 * Sp) / ((2 * Math.PI * fb) ** 2 * (Vb / 1000)) - 1.46 * r; };


  // section 6: cone travel per volt (m) and radiated acceleration per volt, sealed (fb = 0) or ported, two-mass model
  const XMAX = 0.006, WS = 2 * Math.PI * W.fs, KT = W.Mms * WS * WS, CT = (WS * W.Mms) / W.Qts;
  const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  function drive(f, Vb, fb, QL = 7) {
    const w = 2 * Math.PI * f, F = [(W.BL * 1) / W.Re, 0], kb = (KT * VAS) / Vb;
    const a11 = [KT + kb - W.Mms * w * w, w * CT];
    if (!fb) { const X = cdiv(F, a11); return { x: cabs(X[0], X[1]), a: w * w * cabs(X[0], X[1]) }; }
    const wb = 2 * Math.PI * fb, M = kb / (wb * wb), a22 = [kb - M * w * w, (w * wb * M) / QL];
    const det = cmul(a11, a22); det[0] -= kb * kb;
    const X = cdiv(cmul(F, a22), det), Z = cdiv([-kb * F[0], -kb * F[1]], det);
    return { x: cabs(X[0], X[1]), a: w * w * cabs(X[0] + Z[0], X[1] + Z[1]) };
  }
  const dB = (a) => 20 * Math.log10((RHO * W.Sd * a) / (2 * Math.PI) / 2e-5);
  const maxSpl = (d, Va) => dB(d.a * Math.min(Va, XMAX / d.x));


  function heroVideo() {
    const v = $("hero-vid"), dark = matchMedia("(prefers-color-scheme: dark)").matches, k = dark ? "dark" : "light";
    if (v.dataset.k === k) return;
    v.dataset.k = k; v.poster = `media/woofer-${k}.jpg`; v.src = `media/woofer-${k}.mp4`;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
  }

  let charts = [];
  function build() {
    charts.forEach((c) => c.destroy()); charts = [];
    ["c1", "c2", "c3", "c4", "c5", "c6"].forEach((id) => ($(id).innerHTML = ""));
    const teal = css("--teal"), gray = css("--gray"), amber = css("--amber");

    // 1
    const f1 = FS(10, 1000, 220), set1 = tiles($("t1"), ["t_f0", "t_xpk", "t_q"]);
    const ch1 = chart("p1", "ax_x", [{ borderColor: teal }], 1000);
    const g = { m: null, k: null, c: null };
    const up1 = () => { const m = g.m() / 1000, k = g.k(), c = g.c(), F = 6 * 0.3, w0 = Math.sqrt(k / m);
      ch1.data.datasets[0].data = f1.map((f) => ({ x: f, y: X1(f, m, k, c, F) })); ch1.update();
      set1("t_f0", Math.round(w0 / 2 / Math.PI) + " Hz"); set1("t_xpk", X1(w0 / 2 / Math.PI, m, k, c, F).toFixed(1) + " mm"); set1("t_q", (w0 * m / c).toFixed(2)); };
    g.m = slider($("c1"), "l_m", 5, 60, 1, 15, (v) => v + " g", up1);
    g.k = slider($("c1"), "l_k", 300, 6000, 50, 1500, (v) => v + " N/m", up1);
    g.c = slider($("c1"), "l_c", 0.3, 6, 0.1, 1, (v) => v.toFixed(1) + " N·s/m", up1);

    // 2
    const set2 = tiles($("t2"), ["t_qms", "t_qes", "t_qts"]);
    const ch2 = chart("p2", "ax_x", [{ label: t("lg_v"), borderColor: teal }, { label: t("lg_nb"), borderColor: gray, borderDash: [6, 4], borderWidth: 1.5 }], 1000);
    const h = {};
    const up2 = () => { const m = 0.015, k = 1500, c = 1, BL = h.bl(), Re = h.re(), F = (BL * 2) / Re, ce = (BL * BL) / Re, w0 = Math.sqrt(k / m);
      ch2.data.datasets[0].data = f1.map((f) => ({ x: f, y: X1(f, m, k, c + ce, F) }));
      ch2.data.datasets[1].data = f1.map((f) => ({ x: f, y: X1(f, m, k, c, F) })); ch2.update();
      const qm = (w0 * m) / c, qe = (w0 * m) / ce; set2("t_qms", qm.toFixed(2)); set2("t_qes", qe.toFixed(2)); set2("t_qts", (1 / (1 / qm + 1 / qe)).toFixed(2)); };
    h.bl = slider($("c2"), "l_bl", 2, 12, 0.1, 6, (v) => v.toFixed(1) + " T·m", up2);
    h.re = slider($("c2"), "l_re", 2, 16, 0.1, 6, (v) => v.toFixed(1) + " Ω", up2);

    // 3
    const f3 = FS(10, 5000, 260), set3 = tiles($("t3"), ["t_plat", "t_spec", "t_f3"]);
    const ch3 = chart("p3", "ax_spl", [{ label: t("lg_model"), borderColor: teal }, { label: t("lg_spec"), borderColor: amber, borderDash: [6, 4], borderWidth: 1.5 }], 5000);
    $("c3").insertAdjacentHTML("beforeend", `<label class="chk"><input type="checkbox" id="le"><span data-i18n="l_le"></span></label>`);
    let vget;
    const up3 = () => { const V = vget(), le = $("le").checked, off = 20 * Math.log10(V / 2.83);
      const d = f3.map((f) => ({ x: f, y: spl(f, V, le) }));
      ch3.data.datasets[0].data = d; ch3.data.datasets[1].data = f3.map((f) => ({ x: f, y: W.sens + off }));
      ch3.options.scales.y.min = Math.max(40, Math.floor(Math.min(...d.map((p) => p.y)) / 10) * 10); ch3.options.scales.y.max = Math.ceil((W.sens + off + 6) / 5) * 5; ch3.update();
      const P = spl(1000, V, false); set3("t_plat", P.toFixed(1) + " dB"); set3("t_spec", (W.sens + off).toFixed(1) + " dB");
      set3("t_f3", Math.round(f3.find((f) => spl(f, V, false) >= P - 3)) + " Hz"); };
    vget = slider($("c3"), "l_v", 1, 10, 0.01, 2.83, (v) => v.toFixed(2) + " V", up3);
    $("le").addEventListener("change", up3);
    $("params").innerHTML = [["Fs", W.fs + " Hz"], ["R<sub>e</sub>", W.Re + " Ω"], ["L<sub>e</sub>", "0.73 mH"], ["Mms", "17.9 g"], ["Cms", "1.12 mm/N"], ["BL", W.BL + " T·m"], ["Sd", "124.7 cm²"], ["Qms / Qes / Qts", `${W.Qms} / ${W.Qes} / ${W.Qts}`], ["Sensitivity (2.83 V, 1 m)", W.sens + " dB"]]
      .map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("");

    // 4 sealed box
    const P0 = spl(1000, 2.83, false), f45 = FS(10, 1000, 240), set4 = tiles($("t4"), ["t_fc", "t_qtc", "t_f3s"]);
    const ch4 = chart("p4", "ax_spl", [{ label: t("lg_sealed"), borderColor: teal }, { label: t("lg_ib"), borderColor: gray, borderDash: [6, 4], borderWidth: 1.5 }], 1000);
    let vb4;
    const up4 = () => { const Vb = vb4(), a = VAS / Vb;
      ch4.data.datasets[0].data = f45.map((f) => ({ x: f, y: P0 + sealedDb(f, Vb) }));
      ch4.data.datasets[1].data = f45.map((f) => ({ x: f, y: P0 + sealedDb(f, 0) }));
      ch4.options.scales.y.min = 50; ch4.options.scales.y.max = 90; ch4.update();
      set4("t_fc", Math.round(W.fs * Math.sqrt(1 + a)) + " Hz"); set4("t_qtc", (W.Qts * Math.sqrt(1 + a)).toFixed(2)); set4("t_f3s", Math.round(f3of((f) => sealedDb(f, Vb))) + " Hz"); };
    vb4 = slider($("c4"), "l_vb", 3, 60, 0.1, 7.1, (v) => v.toFixed(1) + " L", up4);

    // 5 ported box
    const set5 = tiles($("t5"), ["t_f3v", "t_f3c", "t_port"]);
    const ch5 = chart("p5", "ax_spl", [{ label: t("lg_vented"), borderColor: amber }, { label: t("lg_sealed_same"), borderColor: teal, borderWidth: 1.5 }, { label: t("lg_ib"), borderColor: gray, borderDash: [6, 4], borderWidth: 1.5 }], 1000);
    const g5 = {};
    const up5 = () => { const Vb = g5.vb(), fb = g5.fb();
      ch5.data.datasets[0].data = f45.map((f) => ({ x: f, y: P0 + ventedDb(f, Vb, fb) }));
      ch5.data.datasets[1].data = f45.map((f) => ({ x: f, y: P0 + sealedDb(f, Vb) }));
      ch5.data.datasets[2].data = f45.map((f) => ({ x: f, y: P0 + sealedDb(f, 0) }));
      ch5.options.scales.y.min = 40; ch5.options.scales.y.max = 90; ch5.update();
      set5("t_f3v", Math.round(f3of((f) => ventedDb(f, Vb, fb))) + " Hz"); set5("t_f3c", Math.round(f3of((f) => sealedDb(f, Vb))) + " Hz");
      const L = portLen(Vb, fb); set5("t_port", L > 0 ? (L * 100).toFixed(1) + " cm" : "—"); };
    g5.vb = slider($("c5"), "l_vb", 5, 60, 0.1, 12.7, (v) => v.toFixed(1) + " L", up5);
    g5.fb = slider($("c5"), "l_fb", 25, 60, 0.5, 40, (v) => v.toFixed(1) + " Hz", up5);


    // 6 max loudness
    const f6 = FS(10, 500, 240), set6 = tiles($("t6"), ["t_m40s", "t_m40v", "t_xfb", "t_cross"]);
    const ch6 = chart("p6", "ax_spl", [{ label: t("lg_vented"), borderColor: amber }, { label: t("lg_sealed"), borderColor: teal }, { label: t("lg_xline").replace(/<\/?sub>/g, ""), borderColor: gray, borderDash: [6, 4], borderWidth: 1.5 }], 500);
    const ch6b = chart("p6b", "ax_xmm", [{ label: t("lg_vented"), borderColor: amber }, { label: t("lg_sealed"), borderColor: teal }, { label: t("lg_xmax").replace(/<\/?sub>/g, ""), borderColor: gray, borderDash: [6, 4], borderWidth: 1.5 }], 500);
    const g6 = {};
    const up6 = () => { const Va = Math.sqrt(8 * g6.pw()), vs = g6.vbs(), vv = g6.vbv(), fb = g6.fb();
      const S = (f) => drive(f, vs, 0), V = (f) => drive(f, vv, fb);
      ch6.data.datasets[0].data = f6.map((f) => ({ x: f, y: maxSpl(V(f), Va) }));
      ch6.data.datasets[1].data = f6.map((f) => ({ x: f, y: maxSpl(S(f), Va) }));
      ch6.data.datasets[2].data = f6.map((f) => ({ x: f, y: dB((2 * Math.PI * f) ** 2 * XMAX) }));
      ch6.options.scales.y.min = 60; ch6.options.scales.y.max = 120; ch6.update();
      ch6b.data.datasets[0].data = f6.map((f) => ({ x: f, y: Math.min(25, 1000 * V(f).x * Va) }));
      ch6b.data.datasets[1].data = f6.map((f) => ({ x: f, y: Math.min(25, 1000 * S(f).x * Va) }));
      ch6b.data.datasets[2].data = f6.map((f) => ({ x: f, y: 6 }));
      ch6b.options.scales.y.min = 0; ch6b.options.scales.y.max = 25; ch6b.update();
      set6("t_m40s", maxSpl(S(40), Va).toFixed(1) + " dB"); set6("t_m40v", maxSpl(V(40), Va).toFixed(1) + " dB");
      set6("t_xfb", (1000 * Math.min(V(fb).x * Va, XMAX)).toFixed(1) + " mm");
      let fc = NaN; for (let f = 10; f < 200; f *= 1.005) if (maxSpl(V(f), Va) >= maxSpl(S(f), Va)) { fc = f; break; }
      set6("t_cross", Math.round(fc) + " Hz"); };
    g6.pw = slider($("c6"), "l_pw", 5, 200, 5, 50, (v) => v + " W", up6);
    g6.vbs = slider($("c6"), "l_vbs", 3, 60, 0.1, 7.1, (v) => v.toFixed(1) + " L", up6);
    g6.vbv = slider($("c6"), "l_vbv", 5, 60, 0.1, 12.7, (v) => v.toFixed(1) + " L", up6);
    g6.fb = slider($("c6"), "l_fb", 25, 60, 0.5, 40, (v) => v.toFixed(1) + " Hz", up6);

    charts = [ch1, ch2, ch3, ch4, ch5, ch6, ch6b];
    applyText(); up1(); up2(); up3(); up4(); up5(); up6(); route(false); heroVideo();
  }


  const PAGES = ["intro", "s1", "s2", "s3", "s4", "s5", "s6"];
  function route(scroll) {
    const h = location.hash.slice(1), id = PAGES.includes(h) ? h : "intro", i = PAGES.indexOf(id);
    document.querySelectorAll("main > section").forEach((s) => (s.hidden = (s.id || s.dataset.page) !== id));
    document.querySelectorAll("#side a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
    const nav = (el, j, k) => { el.classList.toggle("empty", j < 0 || j >= PAGES.length); if (j >= 0 && j < PAGES.length) { el.href = "#" + PAGES[j]; el.innerHTML = (k === "pg_prev" ? "← " : "") + t(k) + " · " + t("nav" + j) + (k === "pg_next" ? " →" : ""); } };
    nav($("prev"), i - 1, "pg_prev"); nav($("next"), i + 1, "pg_next");
    charts.forEach((c) => c.resize());
    if (scroll) window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", () => route(true));
  function applyText() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; document.title = t("title"); document.querySelector('meta[name="description"]').content = t("desc");
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
    document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    document.querySelectorAll(".proof > div").forEach((el) => renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }], throwOnError: false }));
  }
  document.querySelectorAll(".eq").forEach((el) => katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false }));
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("pl-lang", lang); history.replaceState(null, "", (lang === "zh" ? "?lang=zh" : location.pathname) + location.hash); build(); }));
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", build);
  build();
})();
