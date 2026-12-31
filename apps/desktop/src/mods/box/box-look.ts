/* @layer renderer-app @kind logic */
import { MOD_LOOK_TOKENS } from '@rotp/mods';

const boxLook = (): string => {
  const values = getComputedStyle(document.documentElement);
  return `:root{${MOD_LOOK_TOKENS.map((name) => `${name}:${values.getPropertyValue(name)}`).join(';')}}`;
};

export { boxLook };
