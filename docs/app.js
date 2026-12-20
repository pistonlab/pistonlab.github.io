(() => {
  const $ = (id) => document.getElementById(id);
  let lang = localStorage.getItem("pl-lang") || (navigator.language.startsWith("zh") ? "zh" : "en");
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

  let charts = [];
  function build() {
    charts.forEach((c) => c.destroy()); charts = [];
    ["c1", "c2", "c3"].forEach((id) => ($(id).innerHTML = ""));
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

    charts = [ch1, ch2, ch3];
    applyText(); up1(); up2(); up3();
  }

  function applyText() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
    document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    document.querySelectorAll(".proof > div").forEach((el) => renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }], throwOnError: false }));
  }
  document.querySelectorAll(".eq").forEach((el) => katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false }));
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("pl-lang", lang); build(); }));
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", build);
  build();
})();
