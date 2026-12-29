/* @layer shared-game @kind logic */
import { NATIVE_BOTTLE_CONTENT, NATIVE_CURRENCY } from '../shops/shop-price-native/shop-price-native.constants';
import type { TellerPrice } from './teller.type';

const nativePriceOf = ({ pay, bottle }: TellerPrice, amount: number): { currency: number; amount: number } => ({
  currency: NATIVE_CURRENCY[pay],
  amount: pay === 'bottle' && bottle !== undefined ? NATIVE_BOTTLE_CONTENT[bottle] : amount,
});

export { nativePriceOf };
