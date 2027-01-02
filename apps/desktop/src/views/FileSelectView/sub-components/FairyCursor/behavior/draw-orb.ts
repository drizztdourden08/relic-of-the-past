/* @layer renderer-hud @kind logic */
import { ORB_COLORS } from '../FairyCursor.constants';
import { orbRadius } from './orb-radius';

const drawOrb = (ctx: CanvasRenderingContext2D, width: number, age: number) => {
  const r = orbRadius(width), flap = 0.6 + 0.35 * Math.cos(age * 23);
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
  halo.addColorStop(0, ORB_COLORS[2]);
  halo.addColorStop(0.34, ORB_COLORS[1]);
  halo.addColorStop(0.6, ORB_COLORS[0]);
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.fillRect(-2 * r, -2 * r, 4 * r, 4 * r);
};

export { drawOrb };
