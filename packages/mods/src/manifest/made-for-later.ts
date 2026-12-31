/* @layer packages @kind logic */
import { MOD_API_VERSION, MOD_FORMAT, MOD_FORMAT_VERSION } from './mod-manifest.constants';
import type { ModManifest } from './mod-manifest.type';
import type { ModProblem } from './mod-problem.type';

const fieldsOf = (value: unknown): Partial<Record<keyof ModManifest, unknown>> =>
  (typeof value === 'object' && value !== null ? value : {});

const newer = (detail: string): ModProblem => ({ kind: 'newer', detail });

const madeForLater = (value: unknown): ModProblem | null => {
  const { format, formatVersion, api, level } = fieldsOf(value);
  if (format !== MOD_FORMAT) return null;
  if (level === 'full') return { kind: 'full-access' };
  if (typeof formatVersion === 'number' && formatVersion > MOD_FORMAT_VERSION) return newer(String(formatVersion));
  return typeof api === 'string' && api !== MOD_API_VERSION ? newer(api) : null;
};

export { madeForLater };
