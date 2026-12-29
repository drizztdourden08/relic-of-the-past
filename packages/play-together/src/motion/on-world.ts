/* @layer shared-together @kind logic */
import { WORLD } from './motion.constants';

const onWorld = (value: number): number => ((Math.round(value) % WORLD) + WORLD) % WORLD;

export { onWorld };
