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

const POINTER = { reach: 11, long: 3, half: 2.5, fill: '#ffd76a', edge: '#181216' } as const;

export { FIRST_NUMBER, FLAP_MS, FLAPS, LAST_NUMBER, NUMBER_SHIFT, POINTER, SHEET_SIZE, USUAL_SIGN };
