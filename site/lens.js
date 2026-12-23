// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
// Thin-lens equation: beta = theta - alpha(theta). Lens at the origin.
function sourcePosition(x, y, einstein, model) {
  const r = Math.max(Math.hypot(x, y), 1e-6);
  const k = model === "sis" ? einstein / r : (einstein * einstein) / (r * r);
  return [x * (1 - k), y * (1 - k)];
}

// Total magnification of a point source at distance beta from the lens.
function magnification(beta, einstein, model) {
  const u = beta / einstein;
  if (u === 0) return Infinity;
  if (model === "sis") return u < 1 ? 2 / u : 1 + 1 / u;
  return (u * u + 2) / (u * Math.sqrt(u * u + 4));
}

if (typeof module !== "undefined") module.exports = { sourcePosition, magnification };

if (typeof document !== "undefined") {
  const byId = id => document.getElementById(id);
  const canvas = byId("sky");
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(canvas.width, canvas.height);
  const half = canvas.width / 2;
  let source = { x: 35, y: 20 };
  let dragging = false;

  function draw() {
    const einstein = Number(byId("mass").value);
    const size = Number(byId("size").value);
    const model = byId("model").value;
    const plain = byId("show").checked;
    let i = 0;
    for (let py = 0; py < canvas.height; py++) {
      for (let px = 0; px < canvas.width; px++, i += 4) {
        const x = px - half, y = py - half;
        const [bx, by] = plain ? [x, y] : sourcePosition(x, y, einstein, model);
        const light = Math.exp(-((bx - source.x) ** 2 + (by - source.y) ** 2) / (2 * size * size));
        image.data[i] = 120 * light;
        image.data[i + 1] = 190 * light;
        image.data[i + 2] = 255 * light;
        image.data[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
    ctx.strokeStyle = "#ffb347";
    ctx.beginPath();
    ctx.moveTo(half - 7, half); ctx.lineTo(half + 7, half);
    ctx.moveTo(half, half - 7); ctx.lineTo(half, half + 7);
    ctx.stroke();
    const mu = magnification(Math.hypot(source.x, source.y), einstein, model);
    byId("mu").textContent = Number.isFinite(mu) ? "×" + mu.toFixed(1) : "∞";
  }

  function move(event) {
    const box = canvas.getBoundingClientRect();
    source = {
      x: Math.round((event.clientX - box.left) / box.width * canvas.width - half),
      y: Math.round((event.clientY - box.top) / box.height * canvas.height - half)
    };
    draw();
  }

  canvas.addEventListener("pointerdown", e => { dragging = true; canvas.setPointerCapture(e.pointerId); move(e); });
  canvas.addEventListener("pointermove", e => { if (dragging) move(e); });
  ["pointerup", "pointercancel"].forEach(type => canvas.addEventListener(type, () => { dragging = false; }));
  canvas.addEventListener("keydown", e => {
    const step = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key];
    if (!step) return;
    e.preventDefault();
    source = { x: source.x + step[0], y: source.y + step[1] };
    draw();
  });
  ["mass", "size", "model", "show"].forEach(id => byId(id).addEventListener("input", draw));
  draw();
}
