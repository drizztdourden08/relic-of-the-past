/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import { BUSH_ID, CROWN_COLS, HEDGE_PARTS, LAND_CLASS, LONG_HEDGE } from './season-land.constants';

const isLeafy = ({ parts }: ShadowObject): boolean => parts.some(({ material }) => material === 'leaves');

const classOfObject = (object: ShadowObject): number => {
  const { id, cols } = object;
  if (HEDGE_PARTS.has(id)) return LAND_CLASS.hedge;
  if (!isLeafy(object)) return LAND_CLASS.none;
  if (id.startsWith(LONG_HEDGE)) return LAND_CLASS.hedge;
  if (id === BUSH_ID) return LAND_CLASS.bush;
  return cols >= CROWN_COLS ? LAND_CLASS.crown : LAND_CLASS.shrub;
};

export { classOfObject };
