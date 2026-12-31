/* @layer shared-sanctuary @kind logic */
import { REPORTER_PLATFORMS } from './reporter-name.constants';
import type { ReporterName } from './reporter-name.type';

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const readReporterName = (value: unknown): ReporterName | null => {
  if (!isObject(value) || typeof value.name !== 'string' || value.name.trim() === '') return null;
  const platform = REPORTER_PLATFORMS.find(({ id }) => id === value.platform)?.id ?? 'other';
  return { platform, name: value.name.trim() };
};

export { readReporterName };
