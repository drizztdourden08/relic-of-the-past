/* @layer renderer-components @kind logic */
import { listNamesPacks } from '@app/storage/names-packs-store';
import { listSpritePacks } from '@app/storage/sprite-packs-store';
import type { PackChecksProps, PackChoice } from '../RaceRulesStep.type';

const racePackChoices = async (kind: PackChecksProps['kind']): Promise<PackChoice[]> => {
  if (kind === 'names') return (await listNamesPacks()).map(({ id, title }) => ({ id, name: title }));
  return (await listSpritePacks()).map(({ packId, content }) => ({ id: packId, name: content.manifest.name }));
};

export { racePackChoices };
