/* @layer renderer-app @kind logic */
import type { UnseenPeople } from '@rotp/mods';

const unseenText = ({ number, types }: UnseenPeople): string =>
  `Room ${number} of a mod has no pictures for ${types.map((type) => `0x${type.toString(16)}`).join(', ')}: no room of the game shows them together with the other people there.`;

export { unseenText };
