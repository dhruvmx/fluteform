const p = require("./app"),
  a = require("node:assert");
for (let h = 1; h <= 15; h++)
  for (let n = 2; n <= 20; n++) {
    let x = p(h, n);
    a(x.I > p(h - 1, n).I);
    a(x.m > p(h, n - 1).m);
    a(Math.abs(x.w - Math.sqrt(1 + ((h * n) / 50) ** 2)) < 1e-9);
    a(Math.abs(x.I - ((h + 0.6) ** 3 - h ** 3) / 12) < 1e-9);
  }
console.log(p(5, 8), p(12, 8));
