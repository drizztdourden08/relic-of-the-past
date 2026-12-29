/* @layer renderer-hud @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import { PIN_EDGE } from '../HudWorldMap.constants';
import type { WorldPin } from '../HudWorldMap.type';

const drawWorldPins = (ctx: CanvasRenderingContext2D, pins: readonly WorldPin[], sight: WorldMapSight, size: number): void => {
  const { width, height } = ctx.canvas;
  const scale = height / sight.tall;
  ctx.clearRect(0, 0, width, height);
  pins.forEach(({ x, y, colour }) => {
    const [left, top] = [width / 2 + (x - sight.x) * scale, height / 2 + (y - sight.y) * scale];
    ctx.beginPath();
    ctx.arc(left, top - size, size * 0.6, Math.PI * 0.85, Math.PI * 0.15);
    ctx.lineTo(left, top);
    ctx.closePath();
    ctx.lineWidth = size * 0.2;
    ctx.strokeStyle = PIN_EDGE;
    ctx.fillStyle = colour;
    ctx.stroke();
    ctx.fill();
  });
};

export { drawWorldPins };
