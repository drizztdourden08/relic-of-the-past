/* @layer shared-asset-extraction @kind logic */
import {
  extractBasketPanel, extractCarvings, extractHurricaneSpin, extractLumberjack, extractNameCards, extractPalaceNameCard,
  extractQuestRooms, extractRiddleQuest,
} from '../../sources/gba-alttp';
import { serializeCarvings } from '../serialize-carvings';
import { serializeGatekeeper } from '../serialize-gatekeeper';
import { serializeHurricaneSpin } from '../serialize-hurricane-spin';
import { serializeLumberjack } from '../serialize-lumberjack';
import { serializeQuestRoom } from '../serialize-quest-room';
import { wordsToBuffer } from '../words-to-buffer';
import type { SupplementBuilders, SupplementContext } from './supplement-builders.type';

const questBuilders = (context: SupplementContext): SupplementBuilders => {
  const { assets, rom, gatekeeper } = context;
  return {
    kGbaPalaceGatekeeper: () => assets.addUint8('kGbaPalaceGatekeeper', serializeGatekeeper(gatekeeper)),
    kGbaAlttpNameCards: () => assets.addUint16('kGbaAlttpNameCards', [...extractNameCards(rom), extractPalaceNameCard(rom)]),
    kGbaAlttpRiddleQuest: () => {
      const quest = extractRiddleQuest(rom);
      assets.addPacked('kGbaAlttpRiddleQuest', [
        wordsToBuffer(Uint16Array.from(quest.riddleTexts)),
        Buffer.from(quest.catchTypes),
        wordsToBuffer(Uint16Array.from(quest.promptTexts)),
      ]);
    },
    kGbaAlttpQuestRooms: () => {
      const rooms = extractQuestRooms(rom);
      assets.addPacked('kGbaAlttpQuestRooms', [
        wordsToBuffer(Uint16Array.from(rooms.map(({ room }) => room))),
        ...rooms.map(serializeQuestRoom),
      ]);
    },
    kGbaAlttpLumberjack: () => {
      const lumberjack = extractLumberjack(rom);
      assets.addPacked('kGbaAlttpLumberjack', [
        Buffer.from(serializeLumberjack(lumberjack)),
        Buffer.concat(lumberjack.tiles.map(({ tile, snes4bpp }) => Buffer.concat([Buffer.from([tile]), snes4bpp]))),
        lumberjack.basketPicture,
      ]);
    },
    kGbaAlttpHurricaneSpin: () =>
      assets.addUint8('kGbaAlttpHurricaneSpin', serializeHurricaneSpin(extractHurricaneSpin(rom))),
    kGbaAlttpCarvings: () => assets.addPacked('kGbaAlttpCarvings', serializeCarvings(extractCarvings(rom))),
    kGbaAlttpBasketPanel: () => {
      const { colours, pictures } = extractBasketPanel(rom);
      assets.addPacked('kGbaAlttpBasketPanel', [colours, ...pictures]);
    },
  };
};

export { questBuilders };
