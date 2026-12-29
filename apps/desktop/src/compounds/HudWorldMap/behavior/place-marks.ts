/* @layer renderer-hud @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import { APART, APART_TURNS } from '../HudWorldMap.constants';
import type { PlacedMark, WorldMark } from '../HudWorldMap.type';

interface MarkBoard { width: number; height: number; sight: WorldMapSight; size: number }

const pushApart = (one: PlacedMark, other: PlacedMark, reach: number): void => {
  const [across, down] = [other.left - one.left || 0.01, other.top - one.top];
  const gap = Math.hypot(across, down);
  if (gap >= reach) return;
  const step = (reach - gap) / gap / 2;
  const share = one.mark.kind === 'hero' ? 0 : 1;
  const rest = other.mark.kind === 'hero' ? 0 : 2 - share;
  one.left -= across * step * (other.mark.kind === 'hero' ? 2 : share);
  one.top -= down * step * (other.mark.kind === 'hero' ? 2 : share);
  other.left += across * step * rest;
  other.top += down * step * rest;
};

const placeMarks = (marks: readonly WorldMark[], { width, height, sight, size }: MarkBoard): PlacedMark[] => {
  const scale = height / sight.tall;
  const placed = marks.map((mark) => ({
    mark, left: width / 2 + (mark.x - sight.x) * scale, top: height / 2 + (mark.y - sight.y) * scale,
  }));
  for (let turn = 0; turn < APART_TURNS; turn++) {
    placed.forEach((one, at) => placed.slice(at + 1).forEach((other) => pushApart(one, other, size * APART)));
  }
  return placed.sort((one, other) => one.top - other.top);
};

export { placeMarks };
