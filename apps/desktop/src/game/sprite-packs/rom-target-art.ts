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

const reading = new Map<string, Promise<void>>();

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

const readMissing = async (romFile: string, known: Map<string, ExtractedTarget>): Promise<void> => {
  const missing = allSpriteTargets().filter(({ id }) => !known.has(id));
  const read = await readTargets(romFile, missing);
  read.forEach((art, at) => {
    const target = missing[at];
    if (target) known.set(target.id, art);
  });
};

const readOnce = (romFile: string, known: Map<string, ExtractedTarget>): Promise<void> => {
  const running = reading.get(romFile);
  if (running) return running;
  const started = readMissing(romFile, known).finally(() => reading.delete(romFile));
  reading.set(romFile, started);
  return started;
};

const romTargetArt = async (romFile: string, targets: readonly SpriteTargetRecord[]): Promise<TargetArtMap> => {
  const known = artByRom.get(romFile) ?? new Map<string, ExtractedTarget>();
  artByRom.set(romFile, known);
  if (!targets.every(({ id }) => known.has(id))) await readOnce(romFile, known);
  return known;
};

export { romTargetArt };
