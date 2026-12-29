/* @layer shared-game @kind logic */
import { optionText } from '../../options/option-text';
import type { PriceValues } from '../blocks/block-fields.type';
import { blockText } from '../blocks/block-text';
import { PRICE_KINDS } from '../blocks/price-kinds.constants';
import type { NumberRange, PriceKind } from '../minigame.type';

const amountsOf = ({ rupees, bombs, arrows, hearts }: PriceValues, kind: PriceKind): NumberRange | undefined =>
  ({ rupees, bombs, arrows, hearts, bottle: undefined, item: undefined })[kind];

const askedKinds = (values: PriceValues): string => PRICE_KINDS.filter((kind) => values.asks.includes(kind)).map((kind) => {
  const name = optionText(blockText(`asks.${kind}`));
  const amounts = amountsOf(values, kind);
  if (amounts === undefined) return name;
  const [from, to] = amounts;
  return from === to ? `${name} ${from}` : `${name} ${from}-${to}`;
}).join(', ');

export { askedKinds };
