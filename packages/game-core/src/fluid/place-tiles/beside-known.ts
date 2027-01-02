/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { hasTiles } from './has-tiles';
import { openBeside } from './open-beside';

const besideKnown = ({ area: played }: CoreLightFrame, area: number): number => openBeside(area).filter((next) => next === played || hasTiles(next)).length;

export { besideKnown };
