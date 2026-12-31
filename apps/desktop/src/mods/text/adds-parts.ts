/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FoundMod } from '@rotp/mods';

const addsParts = ({ adds }: FoundMod['manifest']): Text[] => {
  const has = (kind: string): boolean => adds.content.some((one) => one.kind === kind);
  return [
    ...(adds.settings.length > 0 ? [msg('mods:adds.settings', { count: adds.settings.length })] : []),
    ...(adds.pages.length > 0 ? [msg('mods:adds.pages', { count: adds.pages.length })] : []),
    ...(adds.actions.length > 0 ? [msg('mods:adds.actions', { count: adds.actions.length })] : []),
    ...(adds.hud.length > 0 ? [msg('mods:adds.hud-parts', { count: adds.hud.length })] : []),
    ...(has('sprites') ? [msg('mods:adds.sprites')] : []),
    ...(has('music') ? [msg('mods:adds.music')] : []),
    ...(has('names') ? [msg('mods:adds.names')] : []),
    ...(has('hud') ? [msg('mods:adds.hud')] : []),
    ...(has('language') ? [msg('mods:adds.language')] : []),
    ...(has('character') ? [msg('mods:adds.character')] : []),
    ...(Object.keys(adds.colours).length > 0 ? [msg('mods:adds.colours')] : []),
  ];
};

export { addsParts };
