/* @layer bridge-wasm @kind logic */
import { FLAT_UP } from './snow-land.constants';
import type { Facing } from './snow-land.type';
import { softStep } from './soft-step';

const flatUp = ({ up, down }: Facing): number => softStep(FLAT_UP.from, FLAT_UP.to, up - FLAT_UP.down * Math.max(down, 0));

export { flatUp };
