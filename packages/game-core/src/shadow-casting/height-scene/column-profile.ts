/* @layer bridge-wasm @kind logic */
import type { ShadowPart } from '../../shadow-casting-types';
import { MIN_DEPTH, STEEPEST_ROOF } from './height-scene.constants';
import type { ColumnProfile, PartColumn } from './height-scene.type';


const roofShare = (part: ShadowPart, column: PartColumn, row: number, depth: number): number => {
  const half = (Math.min(part.width, depth) / 2) * Math.max(STEEPEST_ROOF, 1 - part.flatTop);
  const sideways = Math.min(column.x - part.x, part.x + part.width - 1 - column.x);
  const along = Math.min(row, depth - 1 - row);
  return Math.min(1, Math.max(0, Math.min(sideways, along)) / half);
};

const columnProfile = (part: ShadowPart, column: PartColumn): ColumnProfile => {
  const tall = column.bottom - column.top + 1;
  const wanted = part.shape === 'upright' ? tall - Math.max(MIN_DEPTH, part.rise) : part.front;
  const front = Math.max(0, Math.min(wanted, tall - MIN_DEPTH));
  const depth = tall - front;
  const rise = part.shape === 'roof' ? part.rise : 0;
  return {
    back: column.top + front + part.lift,
    depth,
    heightAt: (row) => part.lift + front + (rise ? rise * roofShare(part, column, row, depth) : 0),
  };
};

export { columnProfile };
