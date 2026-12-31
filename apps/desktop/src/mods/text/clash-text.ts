/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { Clash } from '@rotp/mods';
import type { ClashReader } from './clash-text.type';

const clashText = ({ sprites, rooms, names, colours, music }: Clash, { other, wins, text }: ClashReader): string => {
  const parts: Text[] = [
    ...(sprites > 0 ? [msg('mods:clash.sprites', { count: sprites })] : []),
    ...(rooms > 0 ? [msg('mods:clash.rooms', { count: rooms })] : []),
    ...(names > 0 ? [msg('mods:clash.names', { count: names })] : []),
    ...(colours > 0 ? [msg('mods:clash.colours', { count: colours })] : []),
    ...(music ? [msg('mods:clash.music')] : []),
  ];
  return text(msg(wins ? 'mods:clash.wins' : 'mods:clash.loses', { parts: parts.map(text), other }));
};

export { clashText };
