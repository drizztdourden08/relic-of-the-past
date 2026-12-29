/* @layer shared-game @kind logic */
import { NATIVE_BOTTLE_CONTENT, NATIVE_CURRENCY } from '../shops/shop-price-native/shop-price-native.constants';
import type { TellerPay, TellerPrice } from './teller.type';

const currencyOf = (pay: Exclude<TellerPay, 'item'>): number => NATIVE_CURRENCY[pay];

const nativePriceOf = ({ pay, bottle }: TellerPrice, amount: number): { currency: number; amount: number } | null => {
  if (pay === 'item') return null;
  const paid = pay === 'bottle' && bottle !== undefined ? NATIVE_BOTTLE_CONTENT[bottle] : amount;
  return { currency: currencyOf(pay), amount: paid };
};

export { nativePriceOf };
