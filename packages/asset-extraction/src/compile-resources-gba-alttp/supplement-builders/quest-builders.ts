/* @layer shared-asset-extraction @kind logic */
import { extractNameCards, extractPalaceNameCard, extractRiddleQuest } from '../../sources/gba-alttp';
import { serializeGatekeeper } from '../serialize-gatekeeper';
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
  };
};

export { questBuilders };
