/* @layer renderer-lib @kind logic */
import { PRESET_TEXT_HEAD } from './option-presets.constants';
import type { PresetDraft } from './option-presets.type';

/** One line to paste into a chat. A preset file holds the same line. */
const textOfPreset = ({ name, scope, values }: PresetDraft): string => {
  const bytes = new TextEncoder().encode(JSON.stringify({ name, scope, values }));
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
  return `${PRESET_TEXT_HEAD}${btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')}`;
};

export { textOfPreset };
