/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { DataSectionGroup, DataSectionItem } from '@app/compounds/DataSections';

const DATA_BUCKET = 'data';

const MODS_PAGE = 'mods';

const modsItem = (t: I18n['t']): DataSectionItem => (
  { id: MODS_PAGE, title: t('mods:title'), icon: 'package', description: t('views-data-home:mods.description') }
);

const library = (t: I18n['t'], mods: readonly DataSectionItem[]): DataSectionGroup => ({
  id: 'library',
  label: t('views-data-home:library.label'),
  items: [
    { id: 'profiles', title: t('views-data-home:library.profiles.title'), icon: 'users', description: t('views-data-home:library.profiles.description') },
    { id: 'roms', title: t('views-data-home:library.roms.title'), icon: 'gamepad-2', description: t('views-data-home:library.roms.description') },
    { id: 'sprites', title: t('views-data-home:library.sprites.title'), icon: 'image', description: t('views-data-home:library.sprites.description') },
    ...mods,
  ],
});

const studioItems = (t: I18n['t']): readonly DataSectionItem[] => [
  { id: 'characters', title: t('views-data-home:studios.characters.title'), icon: 'user', description: t('views-data-home:studios.characters.description') },
  { id: 'languages', title: t('views-data-home:studios.languages.title'), icon: 'globe', description: t('views-data-home:studios.languages.description') },
  { id: 'msu', title: t('views-data-home:studios.msu.title'), icon: 'headphones', description: t('views-data-home:studios.msu.description') },
  { id: 'saves', title: t('views-data-home:studios.saves.title'), icon: 'save', description: t('views-data-home:studios.saves.description') },
];

const studios = (t: I18n['t'], mods: readonly DataSectionItem[]): DataSectionGroup => ({
  id: 'studios',
  label: t('views-data-home:studios.label'),
  items: [...studioItems(t), ...mods],
});

const folder = (t: I18n['t']): DataSectionGroup => ({
  id: 'folder',
  label: t('views-data-home:folder.label'),
  items: [
    { id: 'storage', title: t('views-data-home:folder.storage.title'), icon: 'hard-drive', description: t('views-data-home:folder.storage.description') },
  ],
});

const dataSectionGroups = (t: I18n['t'], withMods: boolean): readonly DataSectionGroup[] => {
  const mods = withMods ? [modsItem(t)] : [];
  return [library(t, mods), studios(t, mods), folder(t)];
};

export { DATA_BUCKET, dataSectionGroups };
