/* @layer shared-hud @kind logic */
import { budgetProblemsOf } from './budget-problems-of';
import { ISSUE } from './issue-texts';
import { layoutRootsAt } from './layout-roots-at';
import { checkKeys, isRecord, nonEmptyText } from './validate-box';
import { validateCredit } from './validate-credit';
import { collectReflowWarnings } from './validate-motion-warnings';
import { paletteAt } from './validate-palette';
import { readParts } from './validate-parts';
import { validateReferences } from './validate-references';
import { sizeProblemOf } from './validate-size';
import { withoutComments } from './without-comments';
import { LAYOUT_KEYS, REVEALS } from './validate-layout.constants';
import { ROOT_KEYS } from './validate-parts/validate-parts.constants';
import type { HudClusterReveal, HudLayout } from '../types/hud-layout';
import type { HudIssue, Issues } from './issue-texts';
import type { LayoutHeader, ValidationResult } from './validate-layout.type';

const checkOptionalText = (field: unknown, issue: HudIssue, errors: Issues): void => {
  if (field !== undefined && typeof field !== 'string') errors.push(issue);
};

const checkHeader = (value: Record<string, unknown>, errors: Issues): LayoutHeader => {
  checkKeys(value, LAYOUT_KEYS, 'layout', errors);
  const id = nonEmptyText(value.id);
  if (!id) errors.push({ path: 'layout.id', message: ISSUE.needsText('layout', 'id') });
  const name = nonEmptyText(value.name);
  if (!name) errors.push({ path: 'layout.name', message: ISSUE.needsText('layout', 'name') });
  if (typeof value.builtIn !== 'boolean') errors.push({ path: 'layout.builtIn', message: ISSUE.trueFalse() });
  checkOptionalText(value.basedOn, { path: 'layout.basedOn', message: ISSUE.text('based-on') }, errors);
  checkOptionalText(value.glyphPack, { path: 'layout.glyphPack', message: ISSUE.text('glyph-pack') }, errors);
  const reveal = REVEALS.find((candidate) => candidate === value.inGameplay);
  if (value.inGameplay !== undefined && !reveal) {
    errors.push({ path: 'layout.inGameplay', message: ISSUE.oneOfGot(REVEALS, value.inGameplay) });
  }
  return { id, name, reveal };
};

const optionalFields = (
  value: Record<string, unknown>, reveal: HudClusterReveal | undefined, credit: HudLayout['credit'] | null,
): Partial<HudLayout> => ({
  ...(typeof value.basedOn === 'string' ? { basedOn: value.basedOn } : {}),
  ...(typeof value.glyphPack === 'string' ? { glyphPack: value.glyphPack } : {}),
  ...(reveal ? { inGameplay: reveal } : {}),
  ...(credit ? { credit } : {}),
});

const writtenRoots = (value: Record<string, unknown>): Partial<HudLayout> => {
  if (value.parts === undefined) return {};
  const written = [...ROOT_KEYS, 'parts'].flatMap((key) => (value[key] === undefined ? [] : [[key, value[key]] as const]));
  return withoutComments(Object.fromEntries(written)) as Partial<HudLayout>;
};

const refused = (errors: Issues): ValidationResult => ({ doc: null, errors, warnings: [] });

const validateLayout = (value: unknown): ValidationResult => {
  if (!isRecord(value)) return refused([{ path: '', message: ISSUE.object('layout') }]);
  const tooBig = sizeProblemOf(value);
  if (tooBig) return refused([tooBig]);
  const errors: Issues = [];
  const { id, name, reveal } = checkHeader(value, errors);
  const credit = value.credit === undefined ? null : validateCredit(value.credit, errors);
  const reading = readParts(value, errors);
  if (!reading) return refused(errors);
  const { plain, warnings, toSource } = reading;
  const problems: Issues = [];
  const { screen, ...others } = layoutRootsAt(plain, problems);
  const palette = paletteAt(value.palette, problems);
  validateReferences(plain, problems);
  errors.push(...toSource(problems));
  if (!screen || errors.length) return refused(errors);
  const overBudget = budgetProblemsOf({ screen, ...others });
  if (overBudget.length) return refused(overBudget);

  return {
    doc: {
      id, name, builtIn: value.builtIn === true, ...optionalFields(value, reveal, credit), screen,
      ...others,
      ...writtenRoots(value),
      ...(palette ? { palette } : {}),
    },
    errors,
    warnings: [...warnings, ...collectReflowWarnings(screen)],
  };
};

export { validateLayout };
