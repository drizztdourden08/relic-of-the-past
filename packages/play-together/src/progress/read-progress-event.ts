/* @layer shared-together @kind logic */
import { MAX_NAME_BYTES } from '../message/message.constants';
import { mergeOf } from './merge-of';
import { MAX_BYTE, MAX_CAUSE, MAX_CAUSES, MAX_STEP, PLACES_END, START_CAUSE } from './progress.constants';
import type { Merge, ProgressChange, ProgressEvent, ShareChoices } from './progress.type';
import { ruleOf } from './rule-of';

const isWhole = (value: unknown, least: number, most: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= least && value <= most;

const isCause = (cause: unknown): cause is number => cause === START_CAUSE || isWhole(cause, 0, MAX_CAUSE - 1);

const isCauses = (causes: unknown): causes is number[] => Array.isArray(causes) && causes.length <= MAX_CAUSES && causes.every(isCause);

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const isFitting = (at: number, value: unknown, merge: Merge): value is number => {
  const most = ruleOf(at)?.most ?? (merge === 'change' ? MAX_STEP : MAX_BYTE);
  return merge !== 'own' && isWhole(value, merge === 'change' ? -most : 0, most);
};

const readChange = (change: unknown, choices: ShareChoices): ProgressChange | null => {
  if (!isObject(change) || !isWhole(change.at, 0, PLACES_END - 1)) return null;
  const { at, value, causes } = change;
  return isFitting(at, value, mergeOf(at, choices)) && isCauses(causes) ? { at, value, causes } : null;
};

const readProgressEvent = (event: unknown, choices: ShareChoices): ProgressEvent | null => {
  if (!isObject(event) || typeof event.by !== 'string' || event.by.length > MAX_NAME_BYTES || !isWhole(event.number, 0, Number.MAX_SAFE_INTEGER)) return null;
  if (!Array.isArray(event.changes) || event.changes.length > PLACES_END) return null;
  const changes = event.changes.map((change: unknown) => readChange(change, choices));
  if (!changes.every((change) => change !== null)) return null;
  return { by: event.by, number: event.number, changes };
};

export { readProgressEvent };
