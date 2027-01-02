/* @layer renderer-hud @kind logic */
import type { Mote } from '../FairyCursor.type';

const drawDust = (ctx: CanvasRenderingContext2D, motes: Mote[], dt: number, { fx, fy }: { fx: number; fy: number }): void => {
  for (let i = motes.length - 1; i >= 0; i--) {
    const m = motes[i];
    if (!m) continue;
    m.age += dt;
    if (m.age >= m.duration) { motes.splice(i, 1); continue; }
    const t = m.age / m.duration;
    m.x += (m.vx + 5 * Math.sin(m.phase + m.age * 6)) * dt;
    m.y += m.vy * dt;
    const pulse = Math.sin(Math.PI * t), radius = m.radius * (0.2 + 0.8 * pulse);
    const x = m.x - fx, y = m.y - fy;
    ctx.fillStyle = m.color;
    ctx.globalAlpha = pulse * (m.twinkle ? 0.95 : 0.82);
    if (m.twinkle) {
      const arm = radius * 0.24;
      ctx.fillRect(x - radius, y - arm, 2 * radius, 2 * arm);
      ctx.fillRect(x - arm, y - radius, 2 * arm, 2 * radius);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};

export { drawDust };
