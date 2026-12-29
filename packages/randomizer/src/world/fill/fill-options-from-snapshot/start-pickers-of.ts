/* @layer shared-game @kind logic */
import { startOfGame } from '../../start-of-game';
import type { PartialOptionValues } from '../../options.type';
import type { FillWorldOptions } from '../fill-world.type';
import type { FillPickers } from '../fill.type';

const startPickersOf = (values: PartialOptionValues, pickers: FillPickers): FillPickers & Pick<FillWorldOptions, 'openStart'> => {
  const { openStart, uncleHoldsWeapon } = startOfGame(values);
  return { ...pickers, openStart, pickWeapon: uncleHoldsWeapon ? pickers.pickWeapon : undefined };
};

export { startPickersOf };
