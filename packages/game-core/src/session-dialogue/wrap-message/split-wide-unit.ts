/* @layer bridge-wasm @kind logic */
import { JAPANESE_BRACKET, KANA, LINE_WIDTH_PX } from './wrap-message.constants';
import type { RowMeasure } from './row-measure.type';

const fittingLength = (unit: string, widthOf: RowMeasure): number => {
  let length = 1;
  while (length < unit.length && widthOf(unit.slice(0, length + 1)) <= LINE_WIDTH_PX) length += 1;
  return length;
};

const cutOf = (unit: string, widthOf: RowMeasure): number => {
  const bracket = unit.lastIndexOf(JAPANESE_BRACKET);
  return bracket > 1 && widthOf(unit.slice(0, bracket)) <= LINE_WIDTH_PX ? bracket : fittingLength(unit, widthOf);
};

const splitWideUnit = (unit: string, widthOf: RowMeasure): string[] => {
  if (widthOf(unit) <= LINE_WIDTH_PX) return [unit];
  const space = unit.lastIndexOf(' ');
  if (space > 0) return [...splitWideUnit(unit.slice(0, space), widthOf), unit.slice(space + 1)];
  if (!KANA.test(unit)) return [unit];
  const cut = cutOf(unit, widthOf);
  return [unit.slice(0, cut), ...splitWideUnit(unit.slice(cut), widthOf)];
};

export { splitWideUnit };
