/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import type { SeedGoal } from '../../world/goal/goal.type';
import type { ReceiptVoice } from '../receipt-voice';
import { spokenLineOf } from '../spoken-line';
import { textSignsOf } from '../text-signs';
import { GOAL_PHRASES } from './goal-lines.constants';

const goalToldLine = (goal: SeedGoal, voice: ReceiptVoice): ReceiptLine => {
  const { all, some, atSage, names } = GOAL_PHRASES[voice.language];
  const { conditions, needs, end } = goal;
  const amounts = { pieces: goal.pieces, crystals: goal.crystals, pendants: goal.pendants, bosses: goal.bosses, pedestal: undefined, ganon: undefined };
  const list = conditions.map((condition) => {
    const amount = amounts[condition];
    return amount === undefined ? names[condition] : `${names[condition]} ${amount}`;
  });
  const speech = [...(needs < conditions.length ? some : all), ...(end === 'sage' ? atSage : [])];
  return spokenLineOf(speech, { goal: list.join(textSignsOf(voice.language).between), count: String(needs) }, voice);
};

export { goalToldLine };
