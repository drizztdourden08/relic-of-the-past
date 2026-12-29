/* @layer renderer-lib @kind logic */
import type { RaceGroup, RacePack } from '@rotp/run-record';
import type { PackFields, PackRules } from './race-packs.type';

const packsOf = (kind: RaceGroup, ids: readonly string[]): RacePack[] => ids.map((id) => ({ kind, id, version: '' }));

const racePacksOf = ({ language, msuPack, namePacks, spritePacks }: PackFields): RacePack[] => [
  ...packsOf('language', language === undefined ? [] : [language]),
  ...packsOf('music', msuPack === undefined ? [] : [msuPack]),
  ...packsOf('names', namePacks ?? []),
  ...packsOf('sprite', spritePacks ?? []),
];

const idsOf = ({ packs }: PackRules, kind: RaceGroup): string[] => packs.filter((pack) => pack.kind === kind).map(({ id }) => id);

const lockedPackFields = (rules: PackRules): PackFields => {
  const locked = (kind: RaceGroup): boolean => !rules.ownGroups.includes(kind);
  return {
    ...(locked('language') ? { language: idsOf(rules, 'language')[0] } : {}),
    ...(locked('music') ? { msuPack: idsOf(rules, 'music')[0] } : {}),
    ...(locked('names') ? { namePacks: idsOf(rules, 'names') } : {}),
    ...(locked('sprite') ? { spritePacks: idsOf(rules, 'sprite') } : {}),
  };
};

const racePacks = { of: racePacksOf, locked: lockedPackFields };

export { racePacks };
