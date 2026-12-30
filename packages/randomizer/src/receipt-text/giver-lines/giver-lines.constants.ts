/* @layer shared-game @kind constants */
import type { GiverLine } from './giver-line.type';
import type { GiverTextKey } from './giver-texts/giver-texts.type';

const GIVER_LINES: readonly GiverLine[] = [
  { messageId: 14, location: 'check-017', says: 'uncle' },
  { messageId: 322, location: 'check-019', says: 'zoraGreets' },
  { messageId: 323, location: 'check-019', says: 'zoraPrice', beforeSale: true },
  { messageId: 324, location: 'check-019', says: 'zoraSells' },
  { messageId: 261, location: 'check-041', says: 'sickKid' },
  { messageId: 157, location: 'check-060', says: 'oldMan' },
  { messageId: 230, location: 'check-078', says: 'stumpy' },
  { messageId: 205, location: 'check-058', says: 'mazeRace' },
  { messageId: 209, location: 'check-007', says: 'merchantOffers', beforeSale: true },
  { messageId: 212, location: 'check-007', says: 'merchantSoldOut' },
  { messageId: 216, location: 'check-039', says: 'smithsWelcome' },
  { messageId: 223, location: 'check-039', says: 'smithsAlone' },
  { messageId: 224, location: 'check-039', says: 'smithsTogether' },
  { messageId: 217, location: 'check-039', says: 'smithsOffer' },
  { messageId: 218, location: 'check-039', says: 'smithsAskAgain' },
  { messageId: 222, location: 'check-039', says: 'smithsDone' },
  { messageId: 374, location: 'check-052', says: 'generousGuy', room: 0x123 },
  { messageId: 374, location: 'check-088', says: 'generousGuy', room: 0x11e },
  { messageId: 168, location: 'check-272', says: 'capeSign' },
  { messageId: 270, location: 'check-070', says: 'tablet' },
  { messageId: 271, location: 'check-080', says: 'tablet' },
  { messageId: 279, location: 'big-bomb-shop-shelf_center-slot_1', says: 'bombShop' },
  { messageId: 280, location: 'big-bomb-shop-shelf_center-slot_1', says: 'bombShopWithSuperBomb' },
];

const NAMELESS_GIVER_LINES: ReadonlySet<GiverTextKey> = new Set([
  'zoraGreets', 'merchantSoldOut', 'smithsWelcome', 'smithsAlone', 'smithsTogether', 'smithsAskAgain', 'bombShop', 'bombShopWithSuperBomb',
]);

const FREE_WORDS: Readonly<Partial<Record<GiverTextKey, GiverTextKey>>> = { zoraPrice: 'zoraFree', merchantOffers: 'merchantFree' };

export { FREE_WORDS, GIVER_LINES, NAMELESS_GIVER_LINES };
