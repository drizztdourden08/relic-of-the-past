/* @layer renderer-hud @kind logic */
import { DOOR_LINE, DOOR_POST, DOOR_SIZES, RAGGED, SILL_STRENGTH, SLATS, STEPS } from '../HudMap.constants';
import type { DoorSize, DrawDoor, MapLook } from '../HudMap.type';

const plate = (ctx: CanvasRenderingContext2D, look: MapLook, [w, h]: DoorSize, color: string): void => {
  ctx.fillStyle = look.doorEdge;
  ctx.fillRect(-w / 2 - DOOR_LINE, -h / 2 - DOOR_LINE, w + 2 * DOOR_LINE, h + 2 * DOOR_LINE);
  ctx.fillStyle = color;
  ctx.fillRect(-w / 2, -h / 2, w, h);
};

const passage = (color: (look: MapLook) => string): DrawDoor => (ctx, look) => {
  const [w, h] = DOOR_SIZES.open;
  ctx.save();
  ctx.fillStyle = color(look);
  ctx.globalAlpha *= SILL_STRENGTH;
  ctx.fillRect(-w / 2, -h * 0.25, w, h * 0.5);
  ctx.restore();
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate((side * (w - DOOR_POST)) / 2, 0);
    plate(ctx, look, [DOOR_POST, h], color(look));
    ctx.restore();
  });
};

const locked = (kind: 'small-key' | 'big-key', color: (look: MapLook) => string): DrawDoor => (ctx, look, along) => {
  const size = DOOR_SIZES[kind];
  plate(ctx, look, size, color(look));
  if (kind === 'big-key') {
    ctx.strokeStyle = look.doorEdge;
    ctx.lineWidth = 0.22;
    ctx.strokeRect(-size[0] / 2 + 0.5, -size[1] / 2 + 0.5, size[0] - 1, size[1] - 1);
  }
  ctx.save();
  if (along === 'y') ctx.rotate(-Math.PI / 2);
  const round = size[1] * 0.22;
  ctx.fillStyle = look.doorEdge;
  ctx.beginPath();
  ctx.arc(0, -round * 0.6, round, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillRect(-round * 0.45, -round * 0.6, round * 0.9, round * 2.2);
  ctx.restore();
};

const slats: DrawDoor = (ctx, look) => {
  const [w, h] = DOOR_SIZES.shutter;
  plate(ctx, look, [w, h], look.slat);
  ctx.fillStyle = look.doorEdge;
  for (let at = 1; at < SLATS; at += 1) ctx.fillRect(-w / 2 + (w / SLATS) * at - 0.18, -h / 2, 0.36, h);
};

const broken: DrawDoor = (ctx, look) => {
  const [w, h] = DOOR_SIZES.broken;
  ctx.fillStyle = look.door;
  ctx.beginPath();
  RAGGED.forEach(([x, y]) => ctx.lineTo((x * w) / 2, (y * h) / 2));
  ctx.closePath();
  ctx.fill();
};

const steps: DrawDoor = (ctx, look) => {
  const [w, h] = DOOR_SIZES.stairs;
  plate(ctx, look, [w, h], look.doorEdge);
  ctx.fillStyle = look.door;
  for (let at = 0; at < STEPS; at += 1) {
    const wide = w * (1 - at * 0.16);
    ctx.fillRect(-wide / 2, h / 2 - (h / STEPS) * (at + 1) + 0.14, wide, h / STEPS - 0.28);
  }
};

const doorDrawings = { broken, locked, passage, slats, steps };

export { doorDrawings };
