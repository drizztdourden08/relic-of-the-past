/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import type { SetChanges } from './set-changes.type';

const hasId = (value: unknown, id: string): value is { id: string } =>
  typeof value === 'object' && value !== null && 'id' in value && value.id === id;

const isWholeSet = (value: unknown, id: string): value is LanguageSet =>
  hasId(value, id) && 'dialogue' in value && Array.isArray(value.dialogue);

const isSetChanges = (value: unknown, id: string): value is SetChanges =>
  hasId(value, id)
  && 'parts' in value && typeof value.parts === 'object' && value.parts !== null
  && 'dropped' in value && Array.isArray(value.dropped)
  && 'lines' in value && Array.isArray(value.lines);

const journalShapes = { isSetChanges, isWholeSet };

export { journalShapes };
