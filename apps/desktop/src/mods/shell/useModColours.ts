/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { brightnessOf, coloursOf } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { COLOUR_TOKENS, DARK_TEXT_FROM, ON_COLOUR_TOKENS } from './useModColours.constants';

const useModColours = (): void => {
  const { found, running } = useModsStore();

  useEffect(() => {
    const mods = running.flatMap((id) => found.flatMap((one) => (one.ok && one.id === id ? [one.mod] : [])));
    const { style } = document.documentElement;
    const set: string[] = [];
    const put = (token: string, value: string): void => {
      style.setProperty(token, value);
      set.push(token);
    };
    Object.entries(coloursOf(mods)).forEach(([name, hex]) => {
      put(COLOUR_TOKENS[name as keyof typeof COLOUR_TOKENS], hex);
      const on = ON_COLOUR_TOKENS[name];
      if (on !== undefined) put(on, `var(${brightnessOf(hex) < DARK_TEXT_FROM ? '--p-pure-white' : '--p-pure-black'})`);
    });
    return () => set.forEach((token) => style.removeProperty(token));
  }, [found, running]);
};

export { useModColours };
