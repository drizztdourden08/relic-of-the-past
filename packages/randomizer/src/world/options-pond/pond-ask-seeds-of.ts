/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { entryOf } from '../../checked-access';
import { POND_ASK_BOTTLE_CONTENTS, POND_ASK_ROWS, POND_BOTTLE_ROW } from '../pond/pond-ask';
import {
  pondAskBottleContentKeyOf, pondAskBottleKeyOf, pondAskItemKeyOf, pondAskKeyOf,
} from '../pond/pond-ask-keys';
import { pondNameText } from '../pond/pond-name-text';
import { askToggleSeed } from './ask-toggle-seed';
import { askRangeSeedsOf } from './ask-range-seeds-of';
import type { PondInstance } from '../pond/pond-instance.type';
import type { OptionSeed, OptionValue, OptionValues } from '../options.type';

const pondAskSeedsOf = (pond: PondInstance, rows: OptionValues): OptionSeed[] => {
  const at = (key: string): OptionValue => entryOf(rows, key);
  const named = { get pond() { return pondNameText(pond); } };
  const counted = POND_ASK_ROWS.flatMap((row) => [
    askToggleSeed(pondAskKeyOf(pond, row.currency),
      msg('randomizer-world:tpl.pond.askFor', { get pond() { return pondNameText(pond); }, currency: row.currency }),
      at(pondAskKeyOf(pond, row.currency))),
    ...askRangeSeedsOf(pond, row, rows),
  ]);
  return [
    ...counted,
    askToggleSeed(pondAskBottleKeyOf(pond), msg('randomizer-world:tpl.pond.askBottle', named), at(pondAskBottleKeyOf(pond))),
    ...askRangeSeedsOf(pond, POND_BOTTLE_ROW, rows),
    ...POND_ASK_BOTTLE_CONTENTS.map(({ content }) => askToggleSeed(
      pondAskBottleContentKeyOf(pond, content),
      msg('randomizer-world:tpl.pond.askContent', { get pond() { return pondNameText(pond); }, content }),
      at(pondAskBottleContentKeyOf(pond, content)))),
    askToggleSeed(pondAskItemKeyOf(pond), msg('randomizer-world:tpl.pond.askItem', named), at(pondAskItemKeyOf(pond))),
  ];
};

export { pondAskSeedsOf };
