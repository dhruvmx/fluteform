function panel(h, n) {
  let f = 0.3,
    p = 100 / n,
    w = Math.hypot(1, (2 * h) / p),
    t = 2 * f + 0.15 * w,
    I = 2 * (f ** 3 / 12 + f * ((h + f) / 2) ** 2);
  return { w, t, I, m: t * 700, r: (I * 12) / t ** 3 };
}
if (typeof document === "undefined") module.exports = panel;
else {
  let $ = (x) => document.getElementById(x),
    ref = null,
    current;
  function draw() {
    let h = +$("h").value,
      n = +$("n").value,
      { w, t, I, m, r } = (current = panel(h, n)),
      top = 61 - h * 2.5,
      bot = 61 + h * 2.5;
    $("fig").innerHTML =
      '<g fill="#ffae62"><rect y="' +
      (top - 1.5) +
      '" width="500" height="1.5"/><rect y="' +
      bot +
      '" width="500" height="1.5"/><rect y="137" width="500" height="' +
      5 * t +
      '"/></g><polyline fill="none" stroke="#ffd3a3" stroke-width=".75" points="' +
      Array.from(
        { length: 2 * n + 1 },
        (_, i) => (i * 250) / n + "," + (i % 2 ? top : bot),
      ).join(" ") +
      '"/>';
    $("hv").textContent = h + " mm";
    $("nv").textContent = n;
    $("height").textContent = (h + 0.6).toFixed(1) + " mm thick";
    $("gain").textContent = r.toFixed(1) + "×";
    $("mass").textContent = m.toFixed(1) + " g/m²";
    $("math").textContent =
      "Web length " +
      (100 * w).toFixed(2) +
      " mm. Flat sheet " +
      t.toFixed(3) +
      " mm. Face second moment per width " +
      I.toFixed(3) +
      " mm³.";
    $("delta").textContent = ref
      ? "Compared with pinned panel at " +
        ref.m.toFixed(1) +
        " g/m², face bending stiffness is " +
        (I / ref.I).toFixed(2) +
        "× and mass changes by " +
        ((m / ref.m - 1) * 100).toFixed(1) +
        "%."
      : "Pin this panel, then increase the depth. How much extra paper does the web need?";
  }
  $("pin").onclick = () => {
    ref = current;
    draw();
  };
  $("deep").onclick = () => {
    $("h").value = 12;
    draw();
  };
  $("h").oninput = $("n").oninput = draw;
  draw();
}
