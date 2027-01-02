/* @layer renderer-hud @kind logic */
import type { FairyFoot, Mote } from '../FairyCursor.type';

const spawnDust = (foot: FairyFoot, angle: number, fx: number, fy: number): Mote => {
  const twinkle = Math.random() < 0.36;
  const c = Math.cos(angle), s = Math.sin(angle);
  return {
    x: fx + foot.x * c - foot.y * s + (Math.random() - 0.5) * 1.6,
    y: fy + foot.x * s + foot.y * c + 0.6 + Math.random(),
    vx: (Math.random() - 0.5) * 13, vy: 6 + Math.random() * 7,
    age: 0, phase: Math.random() * Math.PI * 2, twinkle,
    duration: twinkle ? 0.22 + Math.random() * 0.18 : 0.55 + Math.random() * 0.45,
    radius: twinkle ? 1.4 + Math.random() : 0.45 + Math.random() * 0.55,
    color: foot.colors[Math.floor(Math.random() * foot.colors.length)] ?? '#ffffff',
  };
};

export { spawnDust };
