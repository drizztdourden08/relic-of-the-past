/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { CARRY_BIT, LINK_RAM, SWORD_AWAY } from './link-bytes.constants';
import type { LinkStatus } from './link-status.type';

const linkStatus = (core: DevCore): LinkStatus => {
  const byte = (name: keyof typeof LINK_RAM): number => devMemory.read(core, 'ram', LINK_RAM[name]);
  return {
    bunny: byte('bunny') !== 0,
    carrying: (byte('carry') & CARRY_BIT) !== 0,
    hasBoots: byte('boots') !== 0,
    hasSword: ![0, SWORD_AWAY].includes(byte('sword')),
  };
};

export { linkStatus };
