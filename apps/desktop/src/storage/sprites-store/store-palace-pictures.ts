/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SpriteBuffer } from '@rotp/asset-extraction';
import { sprites } from '@rotp/packs';
import { assets } from '@rotp/roms';
import { runExtractStep } from '../extraction-client';
import { platformFiles } from '../platform-files';

const storePalacePictures = async (romFile: string): Promise<void> => {
  const { 'gba-alttp': romBytes } = await assets.readSupplementRoms(platformFiles());
  const { extracted } = await sprites.check(platformFiles(), romFile);
  if (!romBytes || !extracted) return;
  const pictures = await runExtractStep<'palace-pictures', SpriteBuffer[]>({
    step: 'palace-pictures', title: msg('data-manager:jobs.extract-sprites', { rom: romFile }), subject: romFile, romBytes, input: undefined,
  });
  await sprites.addSprites(platformFiles(), romFile, pictures);
};

export { storePalacePictures };
