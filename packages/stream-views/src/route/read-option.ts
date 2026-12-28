/* @layer shared-config @kind logic */
import type { OptionValue, RouteOption } from './route.type';
import { COLOR_SHAPE, NAME_SHAPE, SWITCH_WORDS, TRANSPARENT } from './route-options.constants';

type OptionReaders = { [K in RouteOption['kind']]: (option: Extract<RouteOption, { kind: K }>, text: string) => OptionValue | null };

const numberIn = (text: string, min: number, max: number): number | null => {
  const value = Number(text);
  return text.trim() !== '' && Number.isInteger(value) && value >= min && value <= max ? value : null;
};

const readers: OptionReaders = {
  choice: ({ values }, text) => (values.includes(text) ? text : null),
  number: ({ min, max }, text) => numberIn(text, min, max),
  switch: (_option, text) => SWITCH_WORDS.get(text.toLowerCase()) ?? null,
  name: (_option, text) => (NAME_SHAPE.test(text) ? text : null),
  color: (_option, text) => (text === TRANSPARENT || COLOR_SHAPE.test(text) ? text.toLowerCase() : null),
};

const readOption = (option: RouteOption, raw: unknown): OptionValue | null => {
  if (typeof raw !== 'string' && typeof raw !== 'number' && typeof raw !== 'boolean') return null;
  const read = readers[option.kind] as (option: RouteOption, text: string) => OptionValue | null;
  return read(option, String(raw));
};

export { readOption };
