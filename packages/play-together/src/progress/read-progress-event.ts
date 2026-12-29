/* @layer shared-together @kind logic */
import { mergeOf } from './merge-of';
import { HIGHEST_VALUES, MAX_BYTE, MAX_CAUSE, MAX_CAUSES, MAX_CHANGES, MAX_STEP, START_CAUSE } from './progress.constants';
import type { ProgressChange, ProgressEvent, ShareChoices } from './progress.type';

const isWhole = (value: unknown, least: number, most: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= least && value <= most;

const isCause = (cause: unknown): cause is number => cause === START_CAUSE || isWhole(cause, 0, MAX_CAUSE - 1);

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const readChange = (change: unknown, choices: ShareChoices): ProgressChange | null => {
  if (!isObject(change) || !Array.isArray(change.causes) || !isWhole(change.at, 0, MAX_CHANGES - 1)) return null;
  const { at, value } = change;
  const causes: unknown[] = change.causes;
  const merge = mergeOf(at, choices);
  const limit = merge === 'highest' ? HIGHEST_VALUES.find(({ first, last }) => at >= first && at <= last) : undefined;
  if (merge === 'own' || !isWhole(value, merge === 'change' ? -MAX_STEP : 1, limit?.most ?? MAX_BYTE) || causes.length > MAX_CAUSES || !causes.every(isCause)) return null;
  return { at, value, causes };
};

const readProgressEvent = (event: unknown, choices: ShareChoices): ProgressEvent | null => {
  if (!isObject(event) || typeof event.by !== 'string' || !isWhole(event.number, 0, Number.MAX_SAFE_INTEGER)) return null;
  if (!Array.isArray(event.changes) || event.changes.length > MAX_CHANGES) return null;
  const changes = event.changes.map((change: unknown) => readChange(change, choices));
  if (!changes.every((change) => change !== null)) return null;
  return { by: event.by, number: event.number, changes };
};

export { readProgressEvent };
