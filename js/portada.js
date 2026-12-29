/* Portada: el logo se suelda, se pinta y prende sus faros.
   El contorno sale de herramientas/portada/contorno.py (escala 4400 x 958).
   Primera visita: completa. Siguientes: corta. Doble clic (o doble toque) en el logo: se repite completa. */
(function () {
  "use strict";
  var LOGO = [[597,111,475,114,286,129,242,138,166,166,95,171,73,176,62,183,47,197,36,214,23,242,13,276,1,328,0,345,4,366,13,379,30,385,59,384,78,373,86,361,91,343,93,262,102,229,115,212,128,205,147,201,174,202,166,248,135,381,128,444,201,354,242,309,281,272,334,230,394,191,441,167,516,138,580,121],[87,775,97,810,110,834,127,851,150,861,178,863,185,833,271,861,369,882,437,889,535,889,559,892,570,897,593,933,614,947,633,953,661,956,712,956,724,953,739,944,786,900,888,784,990,675,1019,640,1038,613,971,672,775,862,729,900,721,667,695,665,626,669,528,683,517,688,508,700,492,743,401,736,282,721,236,710,227,700,219,666,209,656,155,629,89,606,83,684,83,731],[766,279,762,272,750,313,719,533,712,550,698,562,673,568,625,570,460,567,334,557,181,534,133,532,126,535,164,549,231,564,327,578,432,590,620,602,703,602,748,595,754,573,759,516],[190,105,424,71,525,61,579,61,621,63,667,72,696,82,719,95,718,110,712,123,691,141,679,162,652,242,645,287,647,301,662,316,681,326,698,327,706,324,719,314,735,285,745,247,761,142,774,100,791,75,802,68,813,68,829,74,843,84,1036,269,1025,250,1007,228,941,159,853,59,824,37,800,24,743,8,679,2,549,1,469,4,363,16,290,33,243,52,209,76,196,92],[842,129,855,386,912,379,1041,352,1051,332,951,335,926,226,919,241,919,267,924,312,923,333,913,341,901,347,875,348,856,159],[860,631,908,580,932,560,974,537,1026,516,1056,499,1019,501,985,507,948,520,892,545,882,518,864,440,861,439],[1073,241,1078,274,1095,337,1158,536,1180,597,1205,640,1220,657,1240,670,1259,678,1284,683,1320,683,1347,678,1367,671,1395,654,1421,628,1440,602,1461,563,1480,516,1504,440,1529,346,1540,284,1543,241,1452,241,1441,273,1402,423,1377,495,1360,529,1342,554,1325,569,1305,577,1286,575,1270,565,1253,545,1238,515,1212,439,1176,299,1154,241],[1635,265,1616,284,1602,311,1592,351,1588,392,1590,564,1598,607,1616,645,1631,660,1651,671,1696,682,1955,682,1959,674,1959,612,1954,604,1719,603,1698,600,1682,590,1670,573,1666,558,1663,527,1665,507,1950,507,1957,497,1957,432,1952,423,1664,422,1663,406,1666,376,1672,357,1684,341,1699,334,1715,331,1955,329,1959,322,1959,252,1957,245,1951,241,1711,241,1670,248,1650,255],[2342,244,2338,242,2276,242,2270,249,2269,533,2264,567,2255,586,2240,598,2213,604,2004,605,1998,614,1998,674,2003,682,2206,683,2243,681,2283,671,2303,660,2318,645,2335,611,2345,554,2345,252],[2383,241,2388,275,2404,334,2457,503,2488,594,2500,621,2515,642,2532,659,2555,673,2576,679,2603,683,2638,681,2668,675,2694,664,2716,649,2735,631,2759,598,2775,567,2791,527,2817,442,2839,356,2852,286,2855,241,2765,241,2753,276,2713,432,2690,501,2673,535,2654,562,2636,578,2618,585,2602,585,2585,576,2566,553,2550,522,2525,451,2484,292,2464,241],[2905,241,2899,245,2897,252,2897,672,2899,679,2904,683,2961,683,2967,682,2972,674,2972,250,2965,241],[3089,267,3073,285,3058,312,3049,351,3045,386,3046,570,3056,616,3073,646,3085,659,3102,669,3121,676,3147,681,3186,683,3410,683,3417,681,3422,673,3421,616,3419,609,3413,604,3176,604,3152,600,3139,591,3128,574,3121,546,3120,417,3121,391,3127,365,3135,351,3155,337,3173,334,3416,332,3421,322,3421,253,3418,244,3414,241,3166,241,3139,245,3117,251],[3793,260,3774,250,3749,243,3721,241,3689,246,3659,258,3638,273,3602,312,3583,343,3565,381,3532,470,3498,592,3485,655,3483,682,3556,683,3571,681,3581,674,3589,655,3616,540,3646,453,3662,420,3685,388,3703,370,3722,362,3738,363,3755,373,3769,390,3790,426,3818,502,3870,683,3953,682,3949,657,3931,593,3852,352,3824,293,3813,279],[3986,250,3980,260,3977,271,3980,334,3978,585,3981,648,3986,677,4003,682,4029,683,4059,675,4065,645,4066,579,4068,560,4151,552,4190,554,4214,561,4233,573,4261,600,4308,664,4330,680,4344,683,4361,683,4398,668,4397,662,4387,644,4337,577,4320,546,4351,529,4365,516,4377,495,4387,463,4392,406,4389,355,4380,320,4361,288,4344,273,4320,260,4287,250,4258,245,4016,243,3994,246],[4068,347,4078,336,4099,330,4215,332,4250,338,4272,346,4293,363,4304,386,4307,428,4302,455,4289,471,4261,478,4068,475,4063,432,4061,384,4064,363]];
  var SOPLETES = [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9], [10, 11, 12, 13, 14]]; /* bus · VEJV · ICAR */
  var SUELDA = 2.5, INICIO = .35, ENFRIA = .5;

  var p = document.getElementById("portada"), taller = document.getElementById("taller"),
      cv = document.getElementById("chispas"), g = cv.getContext && cv.getContext("2d");
  var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (quieto || !g) { document.documentElement.className = ""; return; }

  /* ---------- contorno: largo acumulado de cada pieza y de cada soplete ---------- */
  var piezas = LOGO.map(function (c) {
    var P = [], L = [0], i, n = c.length / 2;
    for (i = 0; i <= n; i++) P.push([c[(i % n) * 2], c[(i % n) * 2 + 1]]);
    for (i = 1; i <= n; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    return { P: P, L: L, t: L[n] };
  });
  var grupos = SOPLETES.map(function (ids) {
    var o = 0, G = ids.map(function (i) { var r = { q: piezas[i], o: o }; o += piezas[i].t; return r; });
    return { G: G, t: o };
  });
  function en(q, d) { /* punto a la distancia d sobre la pieza */
    var i = 1; while (i < q.L.length - 1 && q.L[i] < d) i++;
    var a = q.P[i - 1], b = q.P[i], k = (d - q.L[i - 1]) / ((q.L[i] - q.L[i - 1]) || 1);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  function punta(gr, d) {
    for (var i = 0; i < gr.G.length; i++) { var r = gr.G[i]; if (d <= r.o + r.q.t || i === gr.G.length - 1) return en(r.q, Math.min(d - r.o, r.q.t)); }
  }

  /* ---------- medidas ---------- */
  var W, H, X, Y, K, E, SUELO;
  function mide() {
    var r = p.getBoundingClientRect(), l = taller.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; X = l.left - r.left; Y = l.top - r.top; K = l.width / 4400;
    E = Math.max(.55, Math.min(1, l.width / 1100));           /* tamaño de las chispas */
    SUELO = Math.min(Y + l.height + H * .13, H - 100);         /* donde rebotan */
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0);
  }
  function brillo(c) { /* resplandor ya dibujado: mucho más liviano que una sombra */
    var s = document.createElement("canvas"); s.width = s.height = 128; var x = s.getContext("2d"), q = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    c.forEach(function (v) { q.addColorStop(v[0], v[1]); }); x.fillStyle = q; x.fillRect(0, 0, 128, 128); return s;
  }
  var ARCO = brillo([[0, "rgba(255,255,255,1)"], [.1, "rgba(225,235,255,.95)"], [.28, "rgba(140,170,255,.4)"], [1, "rgba(60,90,255,0)"]]),
      BRASA = brillo([[0, "rgba(255,236,190,.9)"], [.25, "rgba(255,170,50,.45)"], [1, "rgba(255,120,10,0)"]]);

  /* ---------- chispas ---------- */
  var ch = [], TOPE = 520;
  function chispa(x, y, n, f, dir) {
    for (var i = 0; i < n && ch.length < TOPE; i++) {
      var a = dir == null ? Math.random() * 6.283 : dir + (Math.random() - .5) * 1.9, v = (60 + Math.random() * Math.random() * 520) * f * E;
      ch.push({ x: x, y: y, u: Math.cos(a) * v, v: Math.sin(a) * v - 70 * E, t: 0, m: .45 + Math.random() * .95, g: (.7 + Math.random() * 1.3) * E });
    }
  }
  function mueveChispas(dt) {
    for (var i = ch.length - 1; i >= 0; i--) {
      var c = ch[i]; c.t += dt; if (c.t >= c.m) { ch[i] = ch[ch.length - 1]; ch.pop(); continue; }
      c.v += 980 * E * dt; c.u *= 1 - .9 * dt; c.x += c.u * dt; c.y += c.v * dt;
      if (c.y > SUELO && c.v > 0) { c.y = SUELO; c.v *= -(.28 + Math.random() * .22); c.u *= .72; }
    }
  }
  var TONOS = ["#fff6dc", "#ffd27a", "#ffa726", "#d9601a"];
  function pintaChispas() {
    g.lineCap = "round";
    for (var i = 0; i < ch.length; i++) {
      var c = ch[i], k = c.t / c.m;
      g.globalAlpha = k > .7 ? (1 - k) / .3 : 1; g.strokeStyle = TONOS[Math.min(3, k * 4.2 | 0)]; g.lineWidth = c.g * (1.7 - k);
      g.beginPath(); g.moveTo(c.x, c.y); g.lineTo(c.x - c.u * .022, c.y - c.v * .022 - .01); g.stroke();
    }
    g.globalAlpha = 1;
  }

  /* ---------- cordón de soldadura: dibuja de a hasta b (distancias del soplete) ---------- */
  function cordon(gr, a, b) {
    g.beginPath();
    gr.G.forEach(function (r) {
      var d0 = Math.max(a - r.o, 0), d1 = Math.min(b - r.o, r.q.t), q = r.q; if (d1 <= d0) return;
      var s = en(q, d0); g.moveTo(X + s[0] * K, Y + s[1] * K);
      for (var i = 1; i < q.L.length && q.L[i] < d1; i++) if (q.L[i] > d0) g.lineTo(X + q.P[i][0] * K, Y + q.P[i][1] * K);
      s = en(q, d1); g.lineTo(X + s[0] * K, Y + s[1] * K);
    });
    g.stroke();
  }
  var CALOR = ["#fffdf2", "#fff0bd", "#ffd880", "#ffb63f", "#f98f22", "#cf6420", "#94504a", "#6b64a0"];
  function suelda(t, alfa, dt) {
    var grueso = Math.max(1.4, 2.6 * E), k = Math.max(0, (t - INICIO) / SUELDA);
    g.lineJoin = "round"; g.lineCap = "round";
    grupos.forEach(function (gr) {
      var d = k * gr.t, cola = ENFRIA / SUELDA * gr.t, fin = Math.min(d, gr.t);
      if (d <= 0) return;
      g.globalAlpha = alfa; g.lineWidth = grueso; g.strokeStyle = "#6478d4"; cordon(gr, 0, fin);
      for (var i = CALOR.length - 1; i >= 0; i--) {
        var b = Math.min(gr.t, d - cola * i / CALOR.length), a = Math.max(0, d - cola * (i + 1) / CALOR.length);
        if (b > a) { g.strokeStyle = CALOR[i]; g.lineWidth = grueso * (1.7 - i * .09); cordon(gr, a, b); }
      }
      if (d < gr.t) {
        var q = punta(gr, d), x = X + q[0] * K, y = Y + q[1] * K, f = .65 + Math.random() * .6;
        g.globalCompositeOperation = "lighter";
        var R = 230 * E * f; g.globalAlpha = .34; g.drawImage(ARCO, x - R, y - R, R * 2, R * 2);
        R = 44 * E * f; g.globalAlpha = 1; g.drawImage(ARCO, x - R, y - R, R * 2, R * 2);
        R = 120 * E * f; g.globalAlpha = .22 * f; g.drawImage(BRASA, x - R * 1.6, SUELO - R * .16, R * 3.2, R * .32);
        g.globalCompositeOperation = "source-over";
        gr.r = (gr.r || 0) + dt * 105; var n = gr.r | 0; gr.r -= n; chispa(x, y, n, 1);
      }
    });
    g.globalAlpha = 1;
  }

  /* ---------- reloj ---------- */
  var t = 0, antes = 0, corre = false, fase = "", completa = true, FIN = INICIO + SUELDA;
  function cuadro(ms) {
    var dt = Math.min(.05, (ms - antes) / 1000 || .016); antes = ms; t += dt;
    g.clearRect(0, 0, W, H);
    var T_PINTA = completa ? FIN - .15 : .1, T_FAROS = completa ? FIN + .95 : .85;
    if (completa && t < T_FAROS) suelda(t, t < FIN + .35 ? 1 : Math.max(0, 1 - (t - FIN - .35) / .5), dt);
    if (fase === "" && t > T_PINTA) { fase = "pinta"; p.classList.add("pinta"); }
    if (fase === "pinta" && t > T_FAROS) { fase = "faros"; p.classList.add("faros"); }
    mueveChispas(dt); pintaChispas();
    if (fase !== "faros" || ch.length) requestAnimationFrame(cuadro); else { corre = false; g.clearRect(0, 0, W, H); }
  }
  function anda() { if (!corre) { corre = true; antes = performance.now(); requestAnimationFrame(cuadro); } }
  function empieza(entera) {
    completa = entera; t = 0; fase = ""; ch.length = 0;
    grupos.forEach(function (gr) { gr.r = 0; });
    p.classList.remove("pinta", "faros", "sigue"); void p.offsetWidth; anda();
  }

  /* ---------- mouse y dedo ---------- */
  var ux = 0, uy = 0, ult = 0;
  function sigue(ev) {
    var r = taller.getBoundingClientRect(); taller.style.setProperty("--x", ev.clientX - r.left + "px"); taller.style.setProperty("--y", ev.clientY - r.top + "px");
    if (fase === "faros") p.classList.add("sigue");
  }
  function apaga() { p.classList.remove("sigue"); }
  p.addEventListener("pointermove", function (ev) {
    if (ev.target.closest("a")) return apaga();
    sigue(ev); var d = Math.hypot(ev.clientX - ux, ev.clientY - uy); if (d < 14) return;
    if (d < 240) { chispa(ev.clientX, ev.clientY, Math.min(5, 1 + d / 22 | 0), .5, Math.atan2(uy - ev.clientY, ux - ev.clientX)); anda(); }
    ux = ev.clientX; uy = ev.clientY;
  });
  p.addEventListener("pointerdown", function (ev) {
    if (ev.target.closest("a")) return;
    sigue(ev); ux = ev.clientX; uy = ev.clientY; chispa(ux, uy, 46, .95); anda();
    var ahora = performance.now(), doble = ahora - ult < 380 && ev.target.closest("#taller"); ult = ahora;
    if (doble && fase === "faros") { ult = 0; empieza(true); }
  });
  p.addEventListener("pointerup", function (ev) { if (ev.pointerType !== "mouse") apaga(); });
  p.addEventListener("pointercancel", apaga); p.addEventListener("pointerleave", apaga);

  /* de vez en cuando, una chispa suelta cae del logo */
  setInterval(function () {
    if (document.hidden || fase !== "faros" || corre) return;
    var q = piezas[Math.random() * piezas.length | 0], s = en(q, Math.random() * q.t);
    chispa(X + s[0] * K, Y + s[1] * K, 16, .6); anda();
  }, 4200);

  addEventListener("resize", mide); mide();
  var visto = false; try { visto = localStorage.getItem("vej_portada") === "1"; localStorage.setItem("vej_portada", "1"); } catch (e) {}
  empieza(!visto);
})();
