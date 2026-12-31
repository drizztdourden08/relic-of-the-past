/* @layer bridge-wasm @kind logic */
import { FIRST_LINE } from './places.constants';
import type { Rect } from './places.type';

const raised = ({ x, y, width, height }: Rect): Rect => ({ x, y: y - FIRST_LINE, width, height });

export { raised };
