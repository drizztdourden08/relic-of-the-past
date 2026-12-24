/* @layer shared-hud @kind constants */
import { HUD_LISTS, choiceValues } from '../../schema';
import { nonEmptyText, numberAt, oneOf } from '../validate-box';
import { enterExitAt, gateAt } from '../validate-motion';
import { paintAt, validateStyle } from '../validate-style';
import { validateValue } from '../validate-value';
import { checkRange } from './check-range';
import { namesAt } from './names-at';
import { wordsAt } from './words-at';
import type { FieldReader, FlatFieldType } from './validate-fields.type';

const nameReader = (expected: string): FieldReader => (raw, _field, { path, ctx }) => {
  const name = nonEmptyText(raw);
  if (name) return name;
  ctx.issues.push(`${path}: expected ${expected}, got ${JSON.stringify(raw)}`);
  return undefined;
};

const integerReader: FieldReader = (raw, field, site) => {
  const { path, ctx: { issues } } = site;
  const value = numberAt(raw, path, issues);
  if (value === undefined) return undefined;
  if (!Number.isInteger(value)) { issues.push(`${path}: expected a whole number, got ${value}`); return undefined; }
  checkRange(value, field, site);
  return value;
};

const FLAT_READERS: Readonly<Record<FlatFieldType, FieldReader>> = {
  value: (raw, field, site) => {
    const value = validateValue(raw, site.path, site.ctx.issues, site.ctx.context);
    checkRange(value, field, site);
    return value;
  },
  expr: (raw, _field, { path, ctx }) => gateAt(raw, path, ctx.issues, ctx.context),
  integer: integerReader,
  step: (raw, _field, { path, ctx }) => {
    if (raw === 1 || raw === -1) return raw;
    ctx.issues.push(`${path}: expected 1 for the next one or -1 for the one before, got ${JSON.stringify(raw)}`);
    return undefined;
  },
  flag: (raw, _field, { path, ctx }) => {
    if (typeof raw === 'boolean') return raw;
    ctx.issues.push(`${path}: expected true or false, got ${JSON.stringify(raw)}`);
    return undefined;
  },
  choice: (raw, field, { path, ctx }) => oneOf(raw, choiceValues(field.choices ?? []), path, ctx.issues),
  text: nameReader('a short text'),
  words: (raw, _field, site) => wordsAt(raw, site),
  paint: (raw, _field, { path, ctx }) => paintAt(raw, path, ctx.issues, { context: ctx.context }),
  style: (raw, _field, { path, ctx }) => validateStyle(raw, path, ctx.issues, ctx.context),
  motion: (raw, _field, { path, ctx }) => enterExitAt(raw, path, ctx.issues, ctx.context),
  node: nameReader('the id of a node'),
  page: nameReader('the id of a page'),
  'app-page': nameReader('the address of a settings page, like "game/picture"'),
  picture: nameReader('a picture file'),
  'list-ref': (raw, _field, { path, ctx }) => oneOf(raw, choiceValues(HUD_LISTS), path, ctx.issues),
  names: (raw, _field, site) => namesAt(raw, site),
  'play-hud': (raw, _field, site) => (raw === 'keep' || raw === 'hide' ? raw : namesAt(raw, site)),
};

export { FLAT_READERS };
