// ❄️ تلج كتبك معايا
(function () {
  // ⏰ التلج هيقف لوحده بعد التاريخ ده
  const END_DATE = new Date('2027-01-08T00:00:00');
  if (new Date() >= END_DATE) return;

  const c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999999';
  document.body.appendChild(c);

  const x = c.getContext('2d');
  let W, H, flakes = [];

  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }
  resize();
  addEventListener('resize', resize);

  for (let i = 0; i < 90; i++) flakes.push({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: 1 + Math.random() * 3,
    s: .5 + Math.random() * 1.5,
    drift: Math.random() * 2 - 1,
    ph: Math.random() * Math.PI * 2
  });

  (function draw(t) {
    if (new Date() >= END_DATE) { c.remove(); return; }
    x.clearRect(0, 0, W, H);
    x.fillStyle = 'rgba(140,190,230,.95)';
    flakes.forEach(f => {
      f.y += f.s;
      f.x += f.drift * .3 + Math.sin(t / 900 + f.ph) * .4;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      if (f.x > W + 5) f.x = -5;
      if (f.x < -5) f.x = W + 5;
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
    });
    requestAnimationFrame(draw);
  })(0);
})();
