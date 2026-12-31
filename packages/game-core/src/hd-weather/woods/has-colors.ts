/* @layer bridge-wasm @kind logic */
import type { ColoredStanding, Standing } from './woods.type';

const hasColors = (standing: Standing | null): standing is ColoredStanding => standing !== null && standing.colors !== null;

export { hasColors };
