/* @layer renderer-app @kind logic */
import { LOOK_TOKENS } from './box.constants';

const boxLook = (): string => {
  const values = getComputedStyle(document.documentElement);
  return `:root{${LOOK_TOKENS.map((name) => `${name}:${values.getPropertyValue(name)}`).join(';')}}`;
};

export { boxLook };
