/* @layer bridge-wasm @kind logic */
import { ROW_INKS } from './room-floors.constants';
import type { FloorPicture } from './room-floors.type';

const floorKey = ({ floor, row }: Pick<FloorPicture, 'floor' | 'row'>): number => floor * ROW_INKS + row;

export { floorKey };
