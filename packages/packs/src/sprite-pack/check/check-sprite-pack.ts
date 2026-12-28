/* @layer shared-storage @kind logic */
import { checkReplacement } from './check-replacement';
import { missingPose } from './missing-pose';
import type { SpriteCheckInput, SpritePackCheck } from './sprite-check.type';
import { SpriteRefused } from './sprite-refused';

const checkSpritePack = async (input: SpriteCheckInput): Promise<SpritePackCheck> => {
  const { packId, content, draft = false } = input;
  const result: SpritePackCheck = { sprites: [], refusals: [] };
  const seen = new Set<string>();
  for (const replacement of content.manifest.replacements) {
    try {
      if (seen.has(replacement.target)) throw new SpriteRefused('repeated-target');
      seen.add(replacement.target);
      const sprite = await checkReplacement(input, replacement);
      const pose = missingPose(sprite.target, replacement.cells);
      if (pose === null || draft) result.sprites.push(sprite);
      if (pose !== null) throw new SpriteRefused('missing-pose', pose);
    } catch (err) {
      if (!(err instanceof SpriteRefused)) throw err;
      result.refusals.push(err.refusalOf(packId, replacement.target));
    }
  }
  return result;
};

export { checkSpritePack };
