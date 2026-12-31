/* @layer shared-asset-extraction @kind logic */
import type { GroveLanguage } from '../grove-lines/grove-lines.type';
import { BEE_SHOP_LINE_COUNT, BEE_SHOP_LINES, BEE_SHOP_PLACE } from './bee-shop-lines.constants';

const emptyLines = (length: number): readonly string[] => Array.from({ length }, () => '');

const withBeeShopLines = (before: readonly string[], language: GroveLanguage): readonly string[] => {
  if (before.length > BEE_SHOP_PLACE) throw new Error(`withBeeShopLines: ${before.length} lines reach past place ${BEE_SHOP_PLACE}`);
  return [...before, ...emptyLines(BEE_SHOP_PLACE - before.length), ...(BEE_SHOP_LINES[language] ?? emptyLines(BEE_SHOP_LINE_COUNT))];
};

export { withBeeShopLines };
