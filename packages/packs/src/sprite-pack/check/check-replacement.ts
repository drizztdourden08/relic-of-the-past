/* @layer shared-storage @kind logic */
import type { SpriteReplacement } from '@rotp/hub-contracts';
import { readCells } from '../sheet/read-cells';
import { creditOfSprite } from './credit-of-sprite';
import { missingPose } from './missing-pose';
import type { CheckedSprite, SpriteCheckInput } from './sprite-check.type';
import { SpriteRefused } from './sprite-refused';

const checkReplacement = async (input: SpriteCheckInput, replacement: SpriteReplacement): Promise<CheckedSprite> => {
  const { packId, content, targets, gamePalettes } = input;
  const target = targets.find((known) => known.id === replacement.target);
  if (!target) throw new SpriteRefused('unknown-target', replacement.target);
  const cells = await readCells({ target, replacement, sheets: content.sheets, gamePalettes });
  const pose = missingPose(target, replacement.cells);
  if (pose !== null) throw new SpriteRefused('missing-pose', pose);
  return { packId, target, replacement, cells, credit: creditOfSprite(content.manifest, replacement) };
};

export { checkReplacement };
