/* @layer renderer-hud @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import {
  FADE_SPEED, FAR_NAMES, NAMES_GROW, PIN_EDGE, SMALL_FROM, SOFT_EDGE, SOFT_NAME, SOFT_SIZE, WHOLE_SIGHT,
} from '../HudWorldMap.constants';
import type { HudWorldView, PlacedLabel } from '../HudWorldMap.type';
import { boxesMeet } from './boxes-meet';
import { nameFont } from './name-font';
import { placeLabels } from './place-labels';
import { placeMarks } from './place-marks';
import { signGrowth } from './sign-growth';
import type { NameLayer, NameMoment, ScreenBox } from './world-painter.type';

const createNameLayer = (): NameLayer => {
  const kept: { key: string; of: readonly unknown[]; labels: PlacedLabel[] } = { key: '', of: [], labels: [] };

  const labelsFor = (ctx: CanvasRenderingContext2D, { marks, pins, places = [] }: HudWorldView, goal: WorldMapSight, pin: number): PlacedLabel[] => {
    const { width, height } = ctx.canvas;
    const tall = pin * SOFT_SIZE;
    const key = [goal.tall.toFixed(2), width, height, tall.toFixed(1)].join(':');
    const of = [marks, pins, places];
    if (kept.key === key && of.every((list, at) => list === kept.of[at])) return kept.labels;
    ctx.font = nameFont(ctx, tall);
    const size = pin * signGrowth(goal);
    const placed = placeMarks(marks, { width: 0, height: 0, sight: goal, size, scale: height / goal.tall });
    const near = WHOLE_SIGHT / goal.tall;
    const most = Math.round(FAR_NAMES * near ** NAMES_GROW);
    const labels = placeLabels(places.filter(({ isSmall }) => !isSmall || near >= SMALL_FROM), {
      placed, pins, size, pin, tall, most, sight: goal, scale: height / goal.tall, widthOf: (name) => ctx.measureText(name).width,
    });
    Object.assign(kept, { key, of, labels });
    return labels;
  };

  return (ctx, view, { sight, pin, told }: NameMoment) => {
    const goal = view.sight();
    const labels = labelsFor(ctx, view, goal, pin);
    const shown = 1 - Math.min(1, Math.abs(Math.log(sight.tall / goal.tall)) * FADE_SPEED);
    if (shown <= 0) return;
    const { width, height } = ctx.canvas;
    const [scale, tall] = [height / sight.tall, pin * SOFT_SIZE];
    ctx.font = nameFont(ctx, tall);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = tall * 0.24;
    labels.forEach(({ name, x, y, half }) => {
      const [left, top] = [width / 2 + (x - sight.x) * scale, height / 2 + (y - sight.y) * scale];
      const box: ScreenBox = { left: left - half, top: top - tall, right: left + half, bottom: top + tall };
      if (told && (told.name === name || boxesMeet(told.box, box))) return;
      ctx.globalAlpha = shown * SOFT_EDGE;
      ctx.strokeStyle = PIN_EDGE;
      ctx.strokeText(name, left, top);
      ctx.globalAlpha = shown;
      ctx.fillStyle = SOFT_NAME;
      ctx.fillText(name, left, top);
    });
    ctx.globalAlpha = 1;
  };
};

export { createNameLayer };
