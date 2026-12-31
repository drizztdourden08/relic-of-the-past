/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FoundMod } from '@rotp/mods';
import { PACK_KINDS } from './adds-parts.constants';

const addsParts = ({ adds, rooms }: FoundMod['manifest']): Text[] => {
  const counts = [['settings', adds.settings], ['pages', adds.pages], ['actions', adds.actions], ['hud-parts', adds.hud], ['rooms', rooms]] as const;
  const kinds = PACK_KINDS.filter((kind) => adds.content.some((one) => one.kind === kind));
  return [
    ...counts.flatMap(([name, { length }]) => (length > 0 ? [msg(`mods:adds.${name}`, { count: length })] : [])),
    ...kinds.map((kind) => msg(`mods:adds.${kind}`)),
    ...(Object.keys(adds.colours).length > 0 ? [msg('mods:adds.colours')] : []),
  ];
};

export { addsParts };
