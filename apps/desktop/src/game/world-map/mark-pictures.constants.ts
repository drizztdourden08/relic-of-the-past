/* @layer renderer-lib @kind constants */
import type { WorldMarkKind } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldSignName } from '@rotp/game-core';

const SHEET_SIZE = 26;

const NUMBER_SHIFT = 7;

const FLAP_MS = 130;

const FLAPS: readonly WorldSignName[] = ['bird-up', 'bird-level', 'bird-down', 'bird-level'];

const USUAL_SIGN: Readonly<Record<Exclude<WorldMarkKind, 'hero'>, WorldSignName>> = {
  goal: 'spot', mirror: 'mirror', bird: 'bird-sits',
};

const FIRST_NUMBER = 1;

const LAST_NUMBER = 8;

const QUARTER_TURN = 90;

const POINTER_LINES: readonly (readonly [colour: string, from: number, wide: number])[] = [
  ['#181216', -13, 1], ['#181216', -12, 3], ['#181216', -11, 5], ['#181216', -10, 5],
  ['#ffd76a', -12, 1], ['#ffd76a', -11, 3],
];

export { FIRST_NUMBER, FLAP_MS, FLAPS, LAST_NUMBER, NUMBER_SHIFT, POINTER_LINES, QUARTER_TURN, SHEET_SIZE, USUAL_SIGN };
