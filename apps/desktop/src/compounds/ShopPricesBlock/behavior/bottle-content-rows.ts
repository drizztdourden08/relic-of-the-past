/* @layer renderer-components @kind logic */
import { BOTTLE_CONTENTS, blockedContentsOfValues, bottleContentKeyOf, refusedContentNote } from '@rotp/randomizer';
import type { BottleContentRowModel } from '../../CurrencyPriceRow';
import type { Values } from './bottle-content-rows.type';

const bottleContentRowsOf = (values: Values): readonly BottleContentRowModel[] => {
  const refused = new Set(blockedContentsOfValues(values));
  return BOTTLE_CONTENTS.map(({ content, label }) => {
    const key = bottleContentKeyOf(content);
    const blocked = refused.has(content);
    return { content, label, key, checked: values[key] !== false, blocked, note: blocked ? refusedContentNote({ content, label }) : '' };
  });
};

export { bottleContentRowsOf };
