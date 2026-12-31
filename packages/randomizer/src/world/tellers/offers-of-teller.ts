/* @layer shared-game @kind logic */
import { drawRange, drawTicked } from '../setting-pattern';
import { HELP_CHOICES, MAJOR_ITEMS, PAY_CHOICES } from './teller-choices.constants';
import { priceIn } from './price-in';
import { PAID_BOTTLES, PRICE_RANGE, READING_PRICES } from './teller-prices.constants';
import type { Rng } from '../../rng';
import type { SettingRange } from '../setting-pattern/setting-field.type';
import type { TellerHelp, TellerOffer, TellerPay, TellerRefusals, TellerSetting } from './teller.type';

const rangesOf = ({ hint, clear, minorWay, majorWay }: TellerSetting): Readonly<Record<Exclude<TellerHelp, 'reading'>, readonly [SettingRange, SettingRange]>> => ({
  hint: [hint, hint], clear: [clear, clear], way: [minorWay, majorWay],
});

const stockOf = ({ hints, clears, ways }: TellerSetting, help: Exclude<TellerHelp, 'reading'>): number | null => {
  const stock = { hint: hints, clear: clears, way: ways }[help];
  return stock === 0 ? null : stock;
};

const readingOffer = (rng: Rng): TellerOffer => {
  const price = READING_PRICES[rng.int(READING_PRICES.length)] ?? 0;
  const asked = { pay: 'rupees', first: price, step: 0, last: price } as const;
  return { help: 'reading', minor: asked, major: asked, stock: null };
};

const paysOf = ({ pays, shows }: TellerSetting, refused: TellerRefusals): readonly TellerPay[] =>
  PAY_CHOICES.map(({ value }) => value as TellerPay).filter((pay) => pays.includes(pay) && !refused.pays.has(pay) && (pay !== 'item' || shows.length > 0));

const offersOfTeller = (rng: Rng, setting: TellerSetting, refused: TellerRefusals): readonly TellerOffer[] => {
  const ranges = rangesOf(setting);
  const pays = paysOf(setting, refused);
  const bottles = PAID_BOTTLES.filter((content) => !refused.bottles.has(content));
  const shows = setting.shows.flatMap((item) => MAJOR_ITEMS[item]?.slice(0, 1) ?? []);
  const asked = (pay: TellerPay, range: SettingRange) => {
    const price = drawRange(rng, range, PRICE_RANGE.step);
    return priceIn(rng, { pay, range: setting.rises ? range : [price, price], shows, bottles });
  };
  return HELP_CHOICES.map(({ value }) => value as TellerHelp).filter((help) => setting.sells.includes(help)).map((help) => {
    if (help === 'reading') return readingOffer(rng);
    const pay = drawTicked(rng, pays) ?? 'rupees';
    const [minor, major] = ranges[help];
    return { help, minor: asked(pay, minor), major: asked(pay, major), stock: stockOf(setting, help) };
  });
};

export { offersOfTeller };
