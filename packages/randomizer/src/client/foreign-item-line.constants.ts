/* @layer bridge-wasm @kind constants */
import { AP_GAME } from '../archipelago/ap-game';

const ELLIPSIS = '...';
const CHARACTER_CUTS = [16, 12, 8];

const NAME_TAIL = /[^A-Za-z0-9]+$/;
const TRANSLATED_NAME_TAIL = /[^\p{L}\p{M}\p{N}]+$/u;

const GAMES_WITH_RECORDED_NAMES: ReadonlySet<string> = new Set([AP_GAME, 'A Link to the Past']);

export { CHARACTER_CUTS, ELLIPSIS, GAMES_WITH_RECORDED_NAMES, NAME_TAIL, TRANSLATED_NAME_TAIL };
