/* @layer renderer-components @kind logic */
import type { ShadowPart } from '@rotp/game-core';

interface SidePoint {
  back: number;
  up: number;
}

const roundSide = ({ height, rise, front, lift }: ShadowPart): SidePoint[] => {
  const tall = height / 2, up = Math.min(rise / 2, tall * 0.98), deep = Math.sqrt(tall * tall - up * up);
  return Array.from({ length: 25 }, (_, at) => {
    const turn = (at / 24) * Math.PI * 2;
    return { back: deep + Math.cos(turn) * deep, up: lift + front + up + Math.sin(turn) * up };
  });
};

const sideShape = (part: ShadowPart): SidePoint[] => {
  if (part.shape === 'flat') return [{ back: 0, up: 0 }, { back: part.height, up: 0 }];
  if (part.shape === 'round') return roundSide(part);
  const front = part.shape === 'upright' ? part.height - Math.max(1, part.rise) : Math.min(part.front, part.height - 1);
  const deep = part.height - front, low = part.lift, top = low + front;
  if (part.shape !== 'roof') return [{ back: 0, up: low }, { back: 0, up: top }, { back: deep, up: top }, { back: deep, up: low }];
  const slope = (Math.min(part.width, deep) / 2) * Math.max(0.05, 1 - part.flatTop), ridge = top + part.rise;
  return [{ back: 0, up: low }, { back: 0, up: top }, { back: slope, up: ridge }, { back: deep - slope, up: ridge }, { back: deep, up: top }, { back: deep, up: low }];
};

export { sideShape };
