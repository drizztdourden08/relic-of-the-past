/* @layer renderer-lib @kind logic */
import { heldPresetValues } from '@rotp/randomizer';
import { MAX_PRESET_NAME, PRESET_TEXT_HEAD } from './option-presets.constants';
import { presetScopeKeys } from './preset-scope-keys';
import type { PresetRead } from './option-presets.type';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const parsedOf = (text: string): unknown => {
  const line = text.trim();
  if (!line.startsWith(PRESET_TEXT_HEAD)) return null;
  try {
    const binary = atob(line.slice(PRESET_TEXT_HEAD.length).replaceAll('-', '+').replaceAll('_', '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0))));
  } catch {
    return null;
  }
};

/** Reads a shared preset. Options this version does not know, or values they do not take, are left out. */
const presetOfText = (text: string): PresetRead => {
  const parsed = parsedOf(text);
  if (!isRecord(parsed)) return { ok: false };
  const { name, scope, values } = parsed;
  if (typeof name !== 'string' || name.trim() === '' || typeof scope !== 'string' || !isRecord(values)) return { ok: false };
  const keys = presetScopeKeys(scope);
  if (keys.size === 0) return { ok: false };
  return { ok: true, preset: { name: name.trim().slice(0, MAX_PRESET_NAME), scope, values: heldPresetValues(values, keys) } };
};

export { presetOfText };
