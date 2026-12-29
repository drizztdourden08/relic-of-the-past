/* @layer shared-game @kind constants */
import type { SettingShares } from '../../setting-pattern';

const FAIR_LIST = { way: 'sure', items: 1 } as const;
const GENEROUS_LIST = { way: 'sure', items: 3 } as const;
const HARD_LIST = { way: 'limit', items: 2, percent: 8, latest: 30 } as const;

const GENEROUS_CONTENTS: SettingShares = {
  'rupees-1': 0, 'rupees-5': 0, 'rupees-20': 25, 'rupees-50': 25, 'rupees-100': 10, 'rupees-300': 5, 'bombs-1': 0, 'bombs-3': 10, 'bombs-10': 5,
  'arrows-1': 0, 'arrows-10': 10, heart: 10, magic: 0, bee: 0, nothing: 0,
};

const HARD_CONTENTS: SettingShares = {
  'rupees-1': 20, 'rupees-5': 15, 'rupees-20': 10, 'rupees-50': 0, 'rupees-100': 0, 'rupees-300': 0, 'bombs-1': 5, 'bombs-3': 0, 'bombs-10': 0,
  'arrows-1': 5, 'arrows-10': 0, heart: 5, magic: 0, bee: 15, nothing: 25,
};

const HARD_PRICE = { price: 'rising', asks: ['rupees'], rounds: 10 } as const;

export { FAIR_LIST, GENEROUS_CONTENTS, GENEROUS_LIST, HARD_CONTENTS, HARD_LIST, HARD_PRICE };
