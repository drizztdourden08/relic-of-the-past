/* @layer renderer-lib @kind logic */
import type { RaceGroup, RacePack } from '@rotp/run-record';
import { listLayouts } from '@app/hud/layout-document-io';
import { playedLanguage } from '@app/profiles/played-language';
import { listSelectableSets } from '@app/storage/languages-store';
import { listMsuPacks } from '@app/storage/msu-store';
import { listNamesPacks } from '@app/storage/names-packs-store';
import { listSpritePacks } from '@app/storage/sprite-packs-store';

const installedPacks = async (): Promise<(pack: RacePack) => boolean> => {
  const [languages, layouts, msu, names, sprites] = await Promise.all([
    listSelectableSets(), listLayouts(), listMsuPacks(), listNamesPacks(), listSpritePacks(),
  ]);
  const known: Partial<Record<RaceGroup, ReadonlySet<string>>> = {
    language: new Set([playedLanguage(''), ...languages.map(({ id }) => id)]),
    hud: new Set(layouts.map(({ id }) => id)),
    music: new Set(msu.map(({ name }) => name)),
    names: new Set(names.map(({ id }) => id)),
    sprite: new Set(sprites.map(({ packId }) => packId)),
  };
  return ({ kind, id }) => known[kind]?.has(id) === true;
};

export { installedPacks };
