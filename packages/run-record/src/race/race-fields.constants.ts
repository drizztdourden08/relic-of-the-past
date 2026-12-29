/* @layer shared-run @kind constants */
import { RACE_GROUPS, RACE_ITEMS, RACE_NAME_LENGTH, RACE_VERSION } from './race.constants';
import type { FieldTest } from './race-fields.type';

const isText: FieldTest = (value) => typeof value === 'string';

const isRecord = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);

const isListOf = (test: FieldTest): FieldTest => (value) => Array.isArray(value) && value.every(test);

const isTextOrNull: FieldTest = (value) => value === null || isText(value);

const isGroup: FieldTest = (value) => RACE_GROUPS.some((group) => group === value);

const isOption: FieldTest = (value) => ['string', 'number', 'boolean'].includes(typeof value);

const isPack: FieldTest = (value) => isRecord(value) && isGroup(value.kind) && isText(value.id) && isText(value.version);

const isAllow: FieldTest = (value) =>
  isRecord(value) && ['states', 'turbo', 'cheats', 'pause'].every((key) => typeof value[key] === 'boolean');

const RACE_FIELDS: Readonly<Record<string, FieldTest>> = {
  v: (value) => value === RACE_VERSION,
  name: (value) => typeof value === 'string' && value.trim() !== '' && value.length <= RACE_NAME_LENGTH,
  app: isText,
  romSha1: isText,
  items: (value) => RACE_ITEMS.some((items) => items === value),
  options: (value) => value === null || (isRecord(value) && Object.values(value).every(isOption)),
  hiddenSeed: isTextOrNull,
  placement: isTextOrNull,
  settings: isRecord,
  ownGroups: isListOf(isGroup),
  packs: isListOf(isPack),
  widgets: isListOf(isText),
  allow: isAllow,
};

export { RACE_FIELDS };
