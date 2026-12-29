/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import type { TellerHelp } from '@rotp/randomizer';
import { tellerOrder } from './teller-order';
import { BYTE, MOST_SOLD, SOLD_AT, TOLD_WORDS, WAY_WORD } from './tellers.constants';

const wordAt = (at: number): number => tellerOrder.byteAt(at) + BYTE * tellerOrder.byteAt(at + 1);

const setWord = (at: number, value: number): void => {
  tellerOrder.setByte(at, value % BYTE);
  tellerOrder.setByte(at + 1, Math.floor(value / BYTE));
};

const numberOf = (check: CheckId): number => all('check').findIndex(({ id }) => id === check) + 1;

const checkOf = (number: number): CheckId | undefined => (number === 0 ? undefined : all('check')[number - 1]?.id);

const tellerMemory = {
  sold: (help: TellerHelp): number => tellerOrder.byteAt(SOLD_AT[help]),
  addSold: (help: TellerHelp): void => tellerOrder.setByte(SOLD_AT[help], Math.min(MOST_SOLD, tellerOrder.byteAt(SOLD_AT[help]) + 1)),
  known: (): ReadonlySet<CheckId> => new Set([WAY_WORD, ...TOLD_WORDS].flatMap((at) => checkOf(wordAt(at)) ?? [])),
  addTold: (check: CheckId): void => {
    const kept = TOLD_WORDS.slice(0, -1).map(wordAt);
    [numberOf(check), ...kept].forEach((value, at) => setWord(TOLD_WORDS[at] ?? WAY_WORD, value));
  },
  way: (): CheckId | undefined => checkOf(wordAt(WAY_WORD)),
  setWay: (check: CheckId | null): void => setWord(WAY_WORD, check === null ? 0 : numberOf(check)),
};

export { tellerMemory };
