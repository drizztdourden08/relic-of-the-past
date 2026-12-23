/* @layer shared-hud @kind logic */
import { budgetProblemsOf } from './budget-problems-of';
import { layoutRootsAt } from './layout-roots-at';
import { checkKeys, isRecord, nonEmptyText } from './validate-box';
import { validateCredit } from './validate-credit';
import { collectReflowWarnings } from './validate-motion-warnings';
import { paletteAt } from './validate-palette';
import { readParts } from './validate-parts';
import { validateReferences } from './validate-references';
import { sizeProblemOf } from './validate-size';
import { LAYOUT_KEYS, REVEALS } from './validate-layout.constants';
import type { HudClusterReveal, HudLayout } from '../types/hud-layout';
import type { Issues } from './validate-box';
import type { LayoutHeader, ValidationResult } from './validate-layout.type';

const checkOptionalText = (field: unknown, path: string, message: string, errors: Issues): void => {
  if (field !== undefined && typeof field !== 'string') errors.push(`${path}: ${message}`);
};

const checkHeader = (value: Record<string, unknown>, errors: Issues): LayoutHeader => {
  checkKeys(value, LAYOUT_KEYS, 'layout', errors);
  const id = nonEmptyText(value.id);
  if (!id) errors.push('layout.id: a layout needs a non-empty id');
  const name = nonEmptyText(value.name);
  if (!name) errors.push('layout.name: a layout needs a non-empty name');
  if (typeof value.builtIn !== 'boolean') errors.push('layout.builtIn: expected true or false');
  checkOptionalText(value.basedOn, 'layout.basedOn', 'expected the id of the layout this one started from', errors);
  checkOptionalText(value.glyphPack, 'layout.glyphPack', "expected a pack id, or 'auto' to follow the device", errors);
  const reveal = REVEALS.find((candidate) => candidate === value.inGameplay);
  if (value.inGameplay !== undefined && !reveal) {
    errors.push(`layout.inGameplay: expected one of ${REVEALS.join(', ')}, got ${JSON.stringify(value.inGameplay)}`);
  }
  return { id, name, reveal };
};

const optionalFields = (value: Record<string, unknown>, reveal: HudClusterReveal | undefined): Partial<HudLayout> => ({
  ...(typeof value.basedOn === 'string' ? { basedOn: value.basedOn } : {}),
  ...(typeof value.glyphPack === 'string' ? { glyphPack: value.glyphPack } : {}),
  ...(reveal ? { inGameplay: reveal } : {}),
});

const writtenRoots = ({ screen, notices, streamer, menu, quick, parts }: HudLayout): Partial<HudLayout> => ({
  screen, parts,
  ...(notices ? { notices } : {}),
  ...(streamer ? { streamer } : {}),
  ...(menu ? { menu } : {}),
  ...(quick ? { quick } : {}),
});

const refused = (errors: string[]): ValidationResult => ({ doc: null, errors, warnings: [] });

const validateLayout = (value: unknown): ValidationResult => {
  if (!isRecord(value)) return refused(['expected a layout document object']);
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
      id, name, builtIn: value.builtIn === true, ...optionalFields(value, reveal), ...(credit ? { credit } : {}), screen,
      ...others,
      ...(value.parts === undefined ? {} : writtenRoots(value as unknown as HudLayout)),
      ...(palette ? { palette } : {}),
    },
    errors,
    warnings: [...warnings, ...collectReflowWarnings(screen)],
  };
};

export { validateLayout };
