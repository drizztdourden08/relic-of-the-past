/* @layer packages @kind logic */
import { HUD_TYPE_ORDER, HUD_TYPE_TEXTS } from './hud-text.constants';

const textOf = (name: string): string => {
  const found = Object.entries(HUD_TYPE_TEXTS).find(([file]) => file.endsWith(`/${name}.type.ts`));
  if (found === undefined) throw new Error(`The types of the HUD have no file "${name}".`);
  return found[1].replace(/^\/\*.*\*\/\n/, '').replace(/^import type [\s\S]*?;\n/gm, '').replace(/^export type \{[\s\S]*?\}(?: from '.*')?;\n/gm, '').trim();
};

const hudTypesText = (): string => `\`\`\`ts\n${HUD_TYPE_ORDER.map(textOf).join('\n\n')}\n\`\`\``;

export { hudTypesText };
