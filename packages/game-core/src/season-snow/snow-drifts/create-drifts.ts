/* @layer bridge-wasm @kind logic */
import { createDice, isOpenAt, openField } from '../snow-field';
import type { Body, FieldStep } from '../snow-field';
import { SHAKE } from '../snow-cap';
import type { SnowLand } from '../snow-land';
import { blowLoose } from './blow-loose';
import { movePowder } from './move-powder';
import { ringWall } from './ring-wall';
import { settleSnow } from './settle-snow';
import { BANG, BLADE, DICE_START, FIRST_AMOUNT, WAY } from './snow-drifts.constants';
import { massAt } from './mass-at';
import { packedAt } from './packed-at';
import { throwPowder } from './throw-powder';
import { walkThrough } from './walk-through';
import type { DriftState, SettlePlace } from './snow-drifts.type';

const swing = (state: DriftState, { blade }: FieldStep): SettlePlace[] => {
  if (!blade) return [];
  const { x, angle, arc } = blade, y = blade.y + BLADE.down, reach = blade.reach * BLADE.reach;
  ringWall(state, { x, y, halfWidth: reach, halfDepth: reach * BLADE.flat, share: BLADE.share, throws: BLADE.throws }, { angle, arc });
  for (let count = 0; count < BLADE.powder; count += 1) {
    const turn = angle + (state.dice() - 0.5) * arc, across = Math.cos(turn), down = Math.sin(turn);
    throwPowder(state, { x: x + across * reach, y: y + down * reach * BLADE.flat, many: 1, across: across * BLADE.ahead, down: down * BLADE.aheadDown, up: BLADE.up, spread: BLADE.arcSpread });
  }
  return [{ x, y: blade.y, reach: BLADE.settle, flat: WAY.flat }];
};

const explode = (state: DriftState, { bangs }: FieldStep): SettlePlace[] => bangs.map(({ x, y }) => {
  ringWall(state, { x, y, ...BANG });
  throwPowder(state, { x, y, many: BANG.powder, up: BANG.up, spread: BANG.spread });
  return { x, y, reach: BANG.reach, flat: WAY.flat, rounds: BANG.rounds };
});

const createDrifts = (land: SnowLand) => {
  const state: DriftState = { land, field: openField(land), amount: 1, dice: createDice(DICE_START), powder: [], treads: new Map() };
  return {
    state,
    follow: (next: SnowLand) => { state.land = next; },
    grow: (amount: number) => { state.amount = amount; },
    step: (step: FieldStep) => {
      if (state.amount < FIRST_AMOUNT) return;
      const walked = step.bodies.flatMap((body) => walkThrough(state, body) ?? []);
      for (const place of [...walked, ...swing(state, step), ...explode(state, step)]) settleSnow(state, place);
      blowLoose(state, step);
      movePowder(state, step);
    },
    shake: ({ x, y }: Body) => throwPowder(state, { x, y, ...SHAKE }),
    depthAt: (x: number, y: number) => {
      if (!isOpenAt(state.land, x, y)) return 0;
      const cell = y * state.land.width + x, mass = massAt(state, cell);
      return Math.max(mass * (1 - packedAt(state, cell)), Math.min(1, mass));
    },
  };
};

export { createDrifts };
