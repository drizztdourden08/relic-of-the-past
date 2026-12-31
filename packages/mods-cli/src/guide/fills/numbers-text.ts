/* @layer packages @kind logic */
import { NUMBERS } from './numbers-text.constants';

const numbersText = (name: string): string => {
  const read = NUMBERS.get(name);
  if (read === undefined) throw new Error(`There is no table "${name}".`);
  return read();
};

export { numbersText };
