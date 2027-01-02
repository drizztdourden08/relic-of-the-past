/* @layer bridge-wasm @kind logic */
import { nightShare } from '../../shadow-casting/day-cycle';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { windNow } from '../../wind-now';
import { createDice } from '../snow-field';
import { createAshCloud } from './create-ash-cloud';
import { drawEmbers } from './draw-embers';
import { drawFlakes } from './draw-flakes';
import type { FallFrame, FlakeSky, SnowFall, SnowFallScene } from './snow-fall.type';
import { drawPowder } from './draw-powder';
import { keepInside } from './keep-inside';
import { DICE_START, FRAME_MS, MOST_STEPS } from './snow-fall.constants';

const moveOver = ({ flakes, embers }: FlakeSky, before: number, area: number): boolean => {
  if (before < 0) return false;
  const [fromX, fromY] = areaHome(before), [toX, toY] = areaHome(area);
  for (const placed of [...flakes, ...embers]) Object.assign(placed, { x: placed.x + fromX - toX, y: placed.y + fromY - toY });
  return true;
};

const isEmpty = ({ amount, powder, specks }: SnowFallScene): boolean => amount === 0 && powder.length === 0 && specks.length === 0;

const createSnowFall = (canvas: HTMLCanvasElement): SnowFall | null => {
  const pen = canvas.getContext('2d'), drawCloud = createAshCloud(), sky: FlakeSky = { flakes: [], embers: [], dice: createDice(DICE_START) }, now = { area: -1, time: -1 };
  if (!pen) return null;

  const rest = (): boolean => {
    sky.flakes.length = 0;
    sky.embers.length = 0;
    return false;
  };

  const stepsOf = (time: number): number => {
    const steps = Math.min(MOST_STEPS, Math.max(0, (time - now.time) / FRAME_MS));
    if (now.time >= 0 && steps < 0.9) return 0;
    now.time = time;
    return Math.round(steps);
  };

  const frameOf = (scene: SnowFallScene, zoom: number): FallFrame => {
    const [homeX, homeY] = areaHome(scene.land.area), { width, height } = scene.mask, { left, top, time, hour } = scene;
    return {
      pen, zoom, width, height, scene: { ...scene, feet: scene.feet.map((foot) => foot - homeY) }, left: left - homeX, top: top - homeY,
      seconds: time / 1000, night: nightShare(hour), steps: stepsOf(time), wind: windNow.at(left + width / 2, top + height / 2),
    };
  };

  return {
    draw: (scene, zoom, part) => {
      if (!scene || isEmpty(scene)) return rest();
      if (now.area !== scene.land.area && !(scene.around && moveOver(sky, now.area, scene.land.area))) rest();
      now.area = scene.land.area;
      const width = scene.mask.width * zoom, height = scene.mask.height * zoom;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      pen.globalAlpha = 1;
      pen.clearRect(0, 0, width, height);
      pen.save();
      if (part) keepInside(pen, part, zoom);
      pen.globalAlpha = scene.brightness;
      const frame = frameOf(scene, zoom);
      drawPowder(frame);
      drawCloud(frame);
      drawEmbers(frame, sky.embers);
      drawFlakes(frame, sky);
      pen.restore();
      return true;
    },
  };
};

export { createSnowFall };
