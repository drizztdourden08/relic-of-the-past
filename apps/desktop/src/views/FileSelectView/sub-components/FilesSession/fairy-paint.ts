/* @layer renderer-hud @kind logic */
import type { Mote } from './FairyCursor.type';

const drawDust = (ctx: CanvasRenderingContext2D, motes: Mote[], dt: number, { fx, fy, glowing }: { fx: number; fy: number; glowing: boolean }) => {
  for (let i = motes.length - 1; i >= 0; i--) {
    const m = motes[i];
    if (!m) continue;
    m.life -= dt * 1.4;
    if (m.life <= 0) { motes.splice(i, 1); continue; }
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    ctx.globalAlpha = m.life;
    ctx.fillStyle = glowing ? '#bbf7ff' : '#ffec98';
    ctx.fillRect(m.x - fx, m.y - fy, 0.5 + m.life, 0.5 + m.life);
  }
};

export { drawDust };
