/* @layer renderer-hud @kind logic */
const drawOrb = (ctx: CanvasRenderingContext2D, width: number, age: number) => {
  const r = Math.max(1, width * 0.16), flap = 0.6 + 0.35 * Math.cos(age * 23);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.rotate(-0.55);
    ctx.fillStyle = 'rgba(214,250,255,0.87)';
    ctx.beginPath();
    ctx.ellipse(r * 1.12, -r * 0.4, r * flap, r * 0.46, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2);
  halo.addColorStop(0, '#fff');
  halo.addColorStop(0.34, '#edffff');
  halo.addColorStop(0.6, '#81dffa');
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.fillRect(-2 * r, -2 * r, 4 * r, 4 * r);
};

export { drawOrb };
