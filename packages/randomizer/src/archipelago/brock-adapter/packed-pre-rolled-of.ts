/* @layer shared-game @kind logic */
import { accessibilityFromSnapshot } from '../../world/accessibility/accessibility-from-snapshot';
import type { PlayerFileInput } from '../player-file/player-file.type';
import { gzipText } from './gzip-text';
import type { PackedPreRolled } from './packed-pre-rolled.type';
import { playerPreRolledOf } from './player-pre-rolled-of';

const packedPreRolledOf = async (input: PlayerFileInput & { seedText: string }): Promise<PackedPreRolled> => {
  const { options, seedText } = input;
  const block = { ...playerPreRolledOf(input, options), seed: seedText, accessibility: accessibilityFromSnapshot(options) };
  return { packed: await gzipText(JSON.stringify(block)) };
};

export { packedPreRolledOf };
