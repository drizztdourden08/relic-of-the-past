/* @layer shared-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { asJson } from './as-json';
import type { IssueInput, IssueItems, IssueName, IssueObject, IssueText } from './issue-texts.type';

const VALUE_ISSUES = {
  unknownKey: (key: string) => msg('hud:issue.unknown-key', { key }),
  shape: (shape: string) => msg('hud:issue.shape', { shape }),
  shapeGot: (shape: string, value: unknown) => msg('hud:issue.shape-got', { shape, got: asJson(value) }),
  object: (what: IssueObject) => msg('hud:issue.object', { what }),
  text: (what: IssueText) => msg('hud:issue.text', { what }),
  name: (what: IssueName, value: unknown) => msg('hud:issue.name', { what, got: asJson(value) }),
  input: (what: IssueInput) => msg('hud:issue.input', { what }),
  list: () => msg('hud:issue.list'),
  listOf: (what: IssueItems) => msg('hud:issue.list-of', { what }),
  filledList: (shape: string) => msg('hud:issue.filled-list', { shape }),
  oneOf: (options: readonly string[]) => msg('hud:issue.one-of', { options: options.join(', ') }),
  oneOfGot: (options: readonly string[], value: unknown) => (
    msg('hud:issue.one-of-got', { options: options.join(', '), got: asJson(value) })
  ),
  onlyOf: (options: readonly string[], value: unknown) => (
    msg('hud:issue.only-of', { options: options.join(', '), got: asJson(value) })
  ),
  either: (first: string, last: string) => msg('hud:issue.either', { first, last }),
  eitherGot: (first: string, last: string, value: unknown) => (
    msg('hud:issue.either-got', { first, last, got: asJson(value) })
  ),
  number: (value: unknown) => msg('hud:issue.number', { got: asJson(value) }),
  numberOr: (shape: string, value: unknown) => msg('hud:issue.number-or', { shape, got: asJson(value) }),
  wholeNumber: (value: unknown) => msg('hud:issue.whole-number', { got: asJson(value) }),
  wholeFromOne: () => msg('hud:issue.whole-from-one'),
  slotNumber: () => msg('hud:issue.slot-number'),
  atLeast: (min: number, value: number) => msg('hud:issue.at-least', { min: String(min), got: String(value) }),
  atMost: (max: number, value: number) => msg('hud:issue.at-most', { max: String(max), got: String(value) }),
  scaleRange: (max: number, value: number) => msg('hud:issue.scale-range', { max: String(max), got: String(value) }),
  step: (value: unknown) => msg('hud:issue.step', { got: asJson(value) }),
  string: (value: unknown) => msg('hud:issue.string', { got: asJson(value) }),
  trueFalse: () => msg('hud:issue.true-false'),
  trueFalseGot: (value: unknown) => msg('hud:issue.true-false-got', { got: asJson(value) }),
  aboveZero: () => msg('hud:issue.above-zero'),
  bothAboveZero: () => msg('hud:issue.both-above-zero'),
  between: (min: number, max: number) => msg('hud:issue.between', { min: String(min), max: String(max) }),
  noNegativeGap: () => msg('hud:issue.no-negative-gap'),
  oneOrFour: () => msg('hud:issue.one-or-four'),
  position: (value: unknown) => msg('hud:issue.position', { got: asJson(value) }),
  fileOrPicture: () => msg('hud:issue.file-or-picture'),
  words: () => msg('hud:issue.words'),
  paint: () => msg('hud:issue.paint'),
  ownColour: () => msg('hud:issue.own-colour'),
};

export { VALUE_ISSUES };
