/* @layer renderer-hud @kind logic */
import { DOOR_SIZES, SLATS, STEPS } from '../HudMap.constants';
import type { MapDoorway, MapLook } from '../HudMap.type';

type Draw = (ctx: CanvasRenderingContext2D, look: MapLook) => void;

const bar = (color: (look: MapLook) => string, [w, h]: readonly [number, number]): Draw => (ctx, look) => {
  ctx.fillStyle = look.doorEdge;
  ctx.fillRect(-w / 2 - 0.4, -h / 2 - 0.4, w + 0.8, h + 0.8);
  ctx.fillStyle = color(look);
  ctx.fillRect(-w / 2, -h / 2, w, h);
};

const keyhole: Draw = (ctx, look) => {
  ctx.fillStyle = look.doorEdge;
  ctx.beginPath();
  ctx.arc(0, -0.2, 0.42, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillRect(-0.18, -0.1, 0.36, 0.8);
};

const slats: Draw = (ctx, look) => {
  const [w, h] = DOOR_SIZES.shutter;
  bar(({ slat }) => slat, DOOR_SIZES.shutter)(ctx, look);
  ctx.fillStyle = look.doorEdge;
  for (let at = 1; at < SLATS; at += 1) ctx.fillRect(-w / 2 + (w / SLATS) * at - 0.14, -h / 2, 0.28, h);
};

const gap: Draw = (ctx, look) => {
  const [w, h] = DOOR_SIZES.broken;
  ctx.fillStyle = look.door;
  ctx.beginPath();
  [[-1, -0.6], [-0.55, -1], [-0.1, -0.5], [0.4, -1], [1, -0.4], [0.7, 0.1], [1, 0.8], [0.35, 0.5], [-0.1, 1], [-0.6, 0.45], [-1, 0.9], [-0.75, 0.1]]
    .forEach(([x = 0, y = 0]) => ctx.lineTo((x * w) / 2, (y * h) / 2));
  ctx.closePath();
  ctx.fill();
};

const steps: Draw = (ctx, look) => {
  const [w, h] = DOOR_SIZES.stairs;
  ctx.fillStyle = look.doorEdge;
  ctx.fillRect(-w / 2 - 0.4, -h / 2 - 0.4, w + 0.8, h + 0.8);
  ctx.fillStyle = look.door;
  for (let at = 0; at < STEPS; at += 1) {
    const wide = w * (1 - at * 0.16);
    ctx.fillRect(-wide / 2, h / 2 - (h / STEPS) * (at + 1) + 0.14, wide, h / STEPS - 0.28);
  }
};

const DOORS: Readonly<Record<MapDoorway['kind'], readonly Draw[]>> = {
  open: [bar(({ door }) => door, DOOR_SIZES.open)],
  entry: [bar(({ hero }) => hero, DOOR_SIZES.open)],
  'small-key': [bar(({ key }) => key, DOOR_SIZES['small-key']), keyhole],
  'big-key': [bar(({ bigKey }) => bigKey, DOOR_SIZES['big-key']), keyhole],
  shutter: [slats],
  broken: [gap],
  stairs: [steps],
};

const drawDoorway = (ctx: CanvasRenderingContext2D, { kind }: MapDoorway, look: MapLook): void => (
  DOORS[kind].forEach((draw) => draw(ctx, look))
);

export { drawDoorway };
