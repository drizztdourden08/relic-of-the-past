/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange } from '../setting-pattern';
import { MAIL_SHARES, MAIL_WAY, ORIGINAL_PERCENT, PERCENT_STEP } from './enemy-groups.constants';
import type { MailShares } from './enemy-numbers.type';

const mailSharesOf = (seed: string, way: string): MailShares => {
  if (way === MAIL_WAY.nothing) return { blue: ORIGINAL_PERCENT, red: ORIGINAL_PERCENT };
  const rng = createRng(`${seed}:enemy-damage:mail`);
  return { blue: drawRange(rng, MAIL_SHARES, PERCENT_STEP), red: drawRange(rng, MAIL_SHARES, PERCENT_STEP) };
};

export { mailSharesOf };
