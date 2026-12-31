/* @layer renderer-hud @kind logic */
import { BRACKET_FROM, BRACKET_TO } from '../PauseItemSlot.constants';

const isBracketGap = (x: number, y: number): boolean =>
  x >= BRACKET_FROM && x < BRACKET_TO && (y < BRACKET_FROM || y >= BRACKET_TO);

const generateCircleDataUrl = (isBrackets: boolean): string => {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas.toDataURL();
  ctx.fillStyle = '#00ff00';
  const cx = 15.5, cy = 15.5;
  const innerR = 11, outerR = 13;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const dx = x - cx, dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= innerR && dist <= outerR && !(isBrackets && isBracketGap(x, y))) {
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  return canvas.toDataURL();
};

const drawn = new Map<boolean, string>();

const getCircleDataUrl = (isBrackets = false): string => {
  const url = drawn.get(isBrackets) ?? generateCircleDataUrl(isBrackets);
  drawn.set(isBrackets, url);
  return url;
};

export { getCircleDataUrl };
