/* @layer renderer-lib @kind logic */
import { LAST_NUMBER } from './mark-pictures.constants';

const nextLanding = (landing: number, by: number): number => ((landing - 1 + by + LAST_NUMBER) % LAST_NUMBER) + 1;

export { nextLanding };
