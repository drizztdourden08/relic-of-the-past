/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { fillWords } from './fill-words';
import { isWords } from './is-words';
import type { HudWordsReader } from '../../menu/menu-data.type';
import type { HudTextFormat, HudTextSpec } from '../../types/hud-text';
import type { Scope } from '../engine.type';

const formatNumber = (n: number, format?: HudTextFormat): string => {
  const whole = String(Math.max(0, Math.round(n)));
  const digits = format?.digits;
  const pad = format?.pad ?? 'none';
  if (digits === undefined || pad === 'none' || whole.length >= digits) return whole;
  return whole.padStart(digits, pad === 'zero' ? '0' : ' ');
};

const contentOf = ({ value, format }: HudTextSpec, scope: Scope, reader?: HudWordsReader): string => {
  if (typeof value === 'string') return value;
  if (isWords(value)) return fillWords(value, { numbers: scope, texts: reader?.texts ?? {} }, reader);
  return formatNumber(resolveValue(value, scope), format);
};

const resolveTextContent = (spec: HudTextSpec, scope: Scope, reader?: HudWordsReader): string => {
  const text = contentOf(spec, scope, reader);
  return spec.letterCase === 'upper' ? text.toUpperCase() : text;
};

export { resolveTextContent };
