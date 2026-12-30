/* @layer bridge-wasm @kind logic */
import { createDice, openField } from '../snow-field';
import type { FieldStep } from '../snow-field';
import type { SnowLand } from '../snow-land';
import { DICE_START, FIRST_AMOUNT, FRAMES } from './ash-field.constants';
import type { AshState } from './ash-field.type';
import { blowAsh } from './blow-ash';
import { floatAsh } from './float-ash';
import { stirAsh } from './stir-ash';

const createAsh = (land: SnowLand) => {
  const state: AshState = { land, field: openField(land), amount: 1, dice: createDice(DICE_START), specks: [], carried: new Map(), seconds: 0 };
  return {
    state,
    follow: (next: SnowLand) => { state.land = next; },
    grow: (amount: number) => { state.amount = amount; },
    step: (step: FieldStep) => {
      state.seconds += 1 / FRAMES;
      if (state.amount < FIRST_AMOUNT) return;
      stirAsh(state, step);
      blowAsh(state, step);
      floatAsh(state, step);
    },
    depthAt: () => 0,
  };
};

type AshField = ReturnType<typeof createAsh>;

export { createAsh };
export type { AshField };
