/* @layer shared-hud @kind constants */
import { HUD_LISTS, choiceValues } from '../../schema';
import { ISSUE } from '../issue-texts';
import { artFileAt, nonEmptyText, numberAt, oneOf } from '../validate-box';
import { enterExitAt, gateAt } from '../validate-motion';
import { paintAt, validateStyle } from '../validate-style';
import { validateValue } from '../validate-value';
import { checkRange } from './check-range';
import { namesAt } from './names-at';
import { wholeNumbersAt } from './whole-numbers-at';
import { wordsAt } from './words-at';
import type { IssueName } from '../issue-texts';
import type { FieldReader, FlatFieldType } from './validate-fields.type';

const nameReader = (what: IssueName): FieldReader => (raw, _field, { path, ctx }) => {
  const name = nonEmptyText(raw);
  if (name) return name;
  ctx.issues.push({ path, message: ISSUE.name(what, raw) });
  return undefined;
};

const integerReader: FieldReader = (raw, field, site) => {
  const { path, ctx: { issues } } = site;
  const value = numberAt(raw, path, issues);
  if (value === undefined) return undefined;
  if (!Number.isInteger(value)) { issues.push({ path, message: ISSUE.wholeNumber(value) }); return undefined; }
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
    ctx.issues.push({ path, message: ISSUE.step(raw) });
    return undefined;
  },
  flag: (raw, _field, { path, ctx }) => {
    if (typeof raw === 'boolean') return raw;
    ctx.issues.push({ path, message: ISSUE.trueFalseGot(raw) });
    return undefined;
  },
  choice: (raw, field, { path, ctx }) => oneOf(raw, choiceValues(field.choices ?? []), path, ctx.issues),
  text: nameReader('text'),
  words: (raw, _field, site) => wordsAt(raw, site),
  paint: (raw, _field, { path, ctx }) => paintAt(raw, path, ctx.issues, { context: ctx.context }),
  style: (raw, _field, { path, ctx }) => validateStyle(raw, path, ctx.issues, ctx.context),
  motion: (raw, _field, { path, ctx }) => enterExitAt(raw, path, ctx.issues, ctx.context),
  node: nameReader('node'),
  page: nameReader('page'),
  panel: nameReader('panel'),
  'app-page': nameReader('app-page'),
  picture: nameReader('picture'),
  art: (raw, _field, { path, ctx }) => artFileAt(raw, path, ctx.issues),
  'list-ref': (raw, _field, { path, ctx }) => oneOf(raw, choiceValues(HUD_LISTS), path, ctx.issues),
  'menu-choice': nameReader('menu-choice'),
  names: (raw, _field, site) => namesAt(raw, site),
  numbers: (raw, _field, site) => wholeNumbersAt(raw, site),
  'play-hud': (raw, _field, site) => (raw === 'keep' || raw === 'hide' ? raw : namesAt(raw, site)),
};

export { FLAT_READERS };
