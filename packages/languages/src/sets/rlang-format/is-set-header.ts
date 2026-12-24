/* @layer shared-storage @kind logic */
import { kLanguages } from '@rotp/asset-extraction';
import { BASE_SET_FORMAT, SET_FORMAT } from '../format-2';
import { JAPANESE } from '../rom-language/extract-rom-pack.constants';
import type { SetHeader } from './rlang-format.type';

const isKnownBase = (base: string): boolean => base === JAPANESE || Object.hasOwn(kLanguages, base);

const hasIdentity = (header: Record<string, unknown>): boolean =>
  typeof header.id === 'string' && typeof header.name === 'string' && header.name.length > 0
  && typeof header.base === 'string' && isKnownBase(header.base);

const hasOriginAndVersion = (header: Record<string, unknown>): boolean =>
  (header.origin === 'rom' || header.origin === 'patch' || header.origin === 'custom') && typeof header.version === 'number';

const hasSupportedFormat = (header: Record<string, unknown>): boolean =>
  header.format === BASE_SET_FORMAT || header.format === SET_FORMAT;

const isSetHeader = (value: unknown): value is SetHeader => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const header = value as Record<string, unknown>;
  return hasIdentity(header) && hasOriginAndVersion(header) && hasSupportedFormat(header);
};

export { isSetHeader };
