/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { nativePriceOf, shownItemIdOf } from '@rotp/randomizer';
import type { TellerPrice } from '@rotp/randomizer';
import { NO_ITEM } from './tellers.constants';

const call = (name: string, ...args: readonly number[]): number =>
  Number(getModule()?.ccall(name, 'number', args.map(() => 'number' as const), [...args]) ?? 0);

const tellerOrder = {
  says: (message: number, gazes: boolean): void => { call('WasmTellerSays', message, gazes ? 1 : 0); },
  reads: (): void => { call('WasmTellerReads'); },
  ends: (heals: boolean): void => { call('WasmTellerEnds', heals ? 1 : 0); },
  takes: (price: TellerPrice, amount: number): boolean => {
    if (amount === 0) return true;
    const native = nativePriceOf(price, amount);
    if (native === null) return call('WasmTellerSees', shownItemIdOf(price) ?? NO_ITEM) === 1;
    return call('WasmTellerTakes', native.currency, native.amount) === 1;
  },
  byteAt: (at: number): number => call('WasmGetTellerByte', at),
  setByte: (at: number, value: number): void => { call('WasmSetTellerByte', at, value); },
};

export { tellerOrder };
