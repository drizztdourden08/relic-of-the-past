/* @layer bridge-wasm @kind logic */
import { wasmGetViewportInfo } from '@rotp/game-core';
import type { PictureSize } from '@rotp/play-modes';
import { FEET } from '../hide-and-seek.constants';
import type { VisiblePart } from './hider.type';

const visiblePart = (whole: PictureSize): VisiblePart => {
  const view = wasmGetViewportInfo();
  if (view === null) return { part: { x: 0, y: 0, ...whole }, link: null };
  const { blackLeft, blackRight, blackTop, blackBottom, linkX, linkY, cameraX, cameraY, extraLeftRight, extraTopBottom } = view;
  const width = whole.width - blackLeft - blackRight;
  const height = whole.height - blackTop - blackBottom;
  return {
    part: { x: blackLeft, y: blackTop, width, height },
    link: { x: linkX - cameraX + extraLeftRight + FEET.x - blackLeft, y: linkY - cameraY + extraTopBottom + FEET.y - blackTop },
  };
};

export { visiblePart };
