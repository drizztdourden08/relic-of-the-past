/* @layer packages @kind logic */
import { HUD_TYPE_ORDER, HUD_TYPE_TEXTS } from './hud-text.constants';

const textOf = (name: string): string => {
  const found = Object.entries(HUD_TYPE_TEXTS).find(([file]) => file.endsWith(`/${name}.type.ts`));
  if (found === undefined) throw new Error(`The types of the HUD have no file "${name}".`);
  return found[1].replace(/^\/\*.*\*\/\n/, '').replace(/^import type [\s\S]*?;\n/gm, '').replace(/^export type \{[\s\S]*?\}(?: from '.*')?;\n/gm, '').trim();
};

const KNOWN_RE = /^(?:type|interface) (\w+)/gm;
const USED_RE = /\b(?:Hud|Sdl)\w+/g;
const MEMBER_RE = / \w+\??: [^;{}]+;(?= )/g;
const CUT_UNION_RE = /(\n {2}\| [^\n;]+)(?=\n\n)/g;

const withoutUnknown = (text: string): string => {
  const known = new Set([...text.matchAll(KNOWN_RE)].map(([, name = '']) => name));
  const isKnown = (part: string): boolean => [...part.matchAll(USED_RE)].every(([name]) => known.has(name));
  const lines = text.split('\n').map((line) => (line.startsWith('interface ') ? line.replace(MEMBER_RE, (member) => (isKnown(member) ? member : '')) : line));
  const kept = lines.filter(isKnown).join('\n').replace(CUT_UNION_RE, '$1;').replace(/\n{3,}/g, '\n\n');
  return kept === text ? kept : withoutUnknown(kept);
};

const hudTypesText = (): string => `\`\`\`ts\n${withoutUnknown(HUD_TYPE_ORDER.map(textOf).join('\n\n'))}\n\`\`\``;

export { hudTypesText };
