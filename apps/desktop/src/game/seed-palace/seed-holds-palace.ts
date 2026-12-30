/* @layer renderer-lib @kind logic */
import { FOUR_SWORD_PALACE_KEY } from '@rotp/randomizer';

const seedHoldsPalace = (randomizer: Pick<NonNullable<Profile['randomizer']>, 'options'> | undefined): boolean =>
  randomizer?.options?.values[FOUR_SWORD_PALACE_KEY] === true;

export { seedHoldsPalace };
