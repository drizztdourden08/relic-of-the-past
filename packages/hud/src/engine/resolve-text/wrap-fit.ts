/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { drawnTextWidth } from './drawn-text-width';
import { KANA_OR_KANJI } from './game-advance.constants';
import { FIT_FACTORS, ONE_LINE_FROM, ONE_LINE_SLACK, SHORT_TEXT_LINES } from './wrap-fit.constants';
import { wrapText } from './wrap-text';
import type { HudTextSpec } from '../../types/hud-text';
import type { Scope } from '../engine.type';
import type { WrapFit } from './wrap-fit.type';

const splitsWord = (text: string, spec: HudTextSpec, room: number): boolean =>
  text.split(/\s+/).some((word) => !KANA_OR_KANJI.test(word) && drawnTextWidth(word, spec) > room);

const wrapFit = (text: string, spec: HudTextSpec, room: number, scope: Scope): WrapFit => {
  const linesAt = (factor: number): number => Math.max(1, wrapText(text, spec, room / factor).length);
  if (spec.lines === undefined) return { count: linesAt(1), factor: 1 };
  const most = Math.max(1, resolveValue(spec.lines, scope));
  const oneLine = room / Math.max(1, drawnTextWidth(text, spec));
  if (most <= SHORT_TEXT_LINES && oneLine >= ONE_LINE_FROM) return { count: 1, factor: Math.min(1, oneLine * ONE_LINE_SLACK) };
  const factor = FIT_FACTORS.find((at) => linesAt(at) <= most && !splitsWord(text, spec, room / at)) ?? 1;
  return { count: Math.min(most, linesAt(factor)), factor };
};

export { wrapFit };
