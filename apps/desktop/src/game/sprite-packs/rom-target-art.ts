/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ExtractedTarget } from '@rotp/asset-extraction';
import { allSpriteTargets } from '@rotp/game-data';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { assets } from '@rotp/roms';
import { runExtractStep } from '../../storage/extraction-client';
import { platformFiles } from '../../storage/platform-files';
import type { TargetArtMap } from './sprite-packs.type';

const artByRom = new Map<string, Map<string, ExtractedTarget>>();

const readTargets = async (romFile: string, targets: readonly SpriteTargetRecord[]): Promise<ExtractedTarget[]> => {
  const romBytes = await assets.readRomBytes(platformFiles(), romFile);
  if (!romBytes) return [];
  return runExtractStep<'sprite-targets', ExtractedTarget[]>({
    step: 'sprite-targets',
    title: msg('sprite-packs:read-game-sprites'),
    subject: romFile,
    romBytes,
    input: { targets },
  });
};

const romTargetArt = async (romFile: string, targets: readonly SpriteTargetRecord[]): Promise<TargetArtMap> => {
  const known = artByRom.get(romFile) ?? new Map<string, ExtractedTarget>();
  artByRom.set(romFile, known);
  if (targets.every(({ id }) => known.has(id))) return known;
  const missing = allSpriteTargets().filter(({ id }) => !known.has(id));
  const read = await readTargets(romFile, missing);
  read.forEach((art, at) => {
    const target = missing[at];
    if (target) known.set(target.id, art);
  });
  return known;
};

export { romTargetArt };
