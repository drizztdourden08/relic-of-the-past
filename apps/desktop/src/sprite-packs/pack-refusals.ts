/* @layer renderer-lib @kind logic */
import { getSpriteTarget } from '@rotp/game-data';
import { checkSpritePack, gamePalettesOf } from '@rotp/packs';
import type { SpriteRefusal } from '@rotp/packs';
import { romTargetArt, targetsOfPacks } from '@app/game/sprite-packs';
import { readSpritePacks } from '@app/storage/sprite-packs-store';

type NamedRefusal = SpriteRefusal & { name: string };

const packRefusals = async (packId: string, romFile: string): Promise<NamedRefusal[]> => {
  const packs = await readSpritePacks([packId]);
  const targets = targetsOfPacks(packs);
  const gamePalettes = gamePalettesOf(await romTargetArt(romFile, targets));
  const checked = await Promise.all(packs.map((pack) => checkSpritePack({ ...pack, targets, gamePalettes })));
  return checked
    .flatMap(({ refusals }) => refusals)
    .map((refusal) => ({ ...refusal, name: getSpriteTarget(refusal.target)?.name ?? refusal.target }));
};

export { packRefusals };
