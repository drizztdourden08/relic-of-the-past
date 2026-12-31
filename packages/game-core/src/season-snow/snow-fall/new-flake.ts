/* @layer bridge-wasm @kind logic */
import { ASH_FLAKE, ASH_SHAPES, BORN, SNOW_FLAKE } from './snow-fall.constants';
import type { FallFrame, Flake } from './snow-fall.type';

const sizeOf = (dice: () => number): number => {
  if (dice() < BORN.small) return 1;
  return dice() < BORN.middle ? 2 : 3;
};

const newFlake = ({ scene: { cover }, left, top, width, height, night }: FallFrame, dice: () => number, isFirst: boolean): Flake => {
  const isAsh = cover === 'ash', size = sizeOf(dice), isHot = isAsh && dice() < ASH_FLAKE.hot + night * ASH_FLAKE.hotByNight;
  return {
    x: left - BORN.beside + dice() * (width + BORN.beside * 2), y: top - BORN.above + dice() * (height + BORN.below), z: isFirst ? dice() * BORN.highest : BORN.from + dice() * BORN.more,
    shape: isAsh ? ASH_SHAPES[isHot ? 0 : size] ?? 1 : size, turn: dice() * BORN.turn, tone: dice(), isHot,
    fall: isAsh ? ASH_FLAKE.fall + dice() * ASH_FLAKE.more : SNOW_FLAKE.fall + size * SNOW_FLAKE.perSize + dice() * SNOW_FLAKE.more,
    sway: isAsh ? ASH_FLAKE.sway + dice() * ASH_FLAKE.swayMore : SNOW_FLAKE.sway + dice() * SNOW_FLAKE.swayMore,
  };
};

export { newFlake };
