/* @layer renderer-hooks @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { decomposeRupees } from '@rotp/randomizer';

const gemsTextOf = (amount: number, text: (text: Text) => string): string => {
  const colours = decomposeRupees(amount).map((gem) => gem.colour);
  return [...new Set(colours)]
    .map((colour) => text(msg('randomizer-rotp:pond-preview.gem', {
      count: colours.filter((entry) => entry === colour).length, colour,
    })))
    .join(', ');
};

export { gemsTextOf };
