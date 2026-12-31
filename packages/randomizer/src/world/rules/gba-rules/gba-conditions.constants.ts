/* @layer shared-game @kind constants */
import { compileRule } from '../rule-eval';
import { option } from '../rule-node-build';

const PALACE_FOR_HEROES = compileRule(option('gba.palaceHeroes', true));
const PALACE_FOR_ALL = compileRule(option('gba.palaceHeroes', false));

const ICE_SWITCH_GONE = compileRule(option('gba.icePuzzle', true));

export { ICE_SWITCH_GONE, PALACE_FOR_ALL, PALACE_FOR_HEROES };
