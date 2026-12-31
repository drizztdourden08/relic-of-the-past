/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useSettings } from '@drizztdourden08/brock-react';
import type { ScreenMeta, SearchEntrySeed } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { GbaSettings } from '@app/views/ProfileHub/sub-components/gba-settings';

const meta: ScreenMeta = { title: 'GBA', icon: 'puzzle', showHeader: true, order: 5, keywords: ['gba', 'game boy advance', 'second cartridge', 'four swords', 'extra dungeon', 'differences', 'remake'] };

const searchEntries: SearchEntrySeed[] = [
  { label: msg('gba:group.quest'), keywords: ['palace', 'four sword', 'extra dungeon', 'riddles', 'lumberjack', 'hurricane', 'spin', 'technique'], anchor: 'gba-quest', description: msg('gba:intro') },
  { label: msg('gba:group.places'), keywords: ['shop', 'bee', 'fairy', 'flute', 'bird', 'landing', 'mimic cave', 'rocks'], anchor: 'gba-places', description: msg('gba:intro') },
  { label: msg('gba:group.items'), keywords: ['pots', 'signs', 'bushes', 'sword', 'arrows', 'fire rod', 'boomerang', 'hammer', 'lamp', 'shovel', 'diving'], anchor: 'gba-items', description: msg('gba:intro') },
  { label: msg('gba:group.world'), keywords: ['ice palace', 'digging', 'fairies', 'desert', 'bombs', 'trees', 'mines'], anchor: 'gba-world', description: msg('gba:intro') },
  { label: msg('gba:group.enemies'), keywords: ['like like', 'mothula', 'flash', 'hit'], anchor: 'gba-enemies', description: msg('gba:intro') },
  { label: msg('gba:group.picture'), keywords: ['colors', 'bunny', 'big bomb', 'fountain', 'small picture'], anchor: 'gba-picture', description: msg('gba:intro') },
  { label: msg('gba:group.menus'), keywords: ['file select', 'dungeon name', 'item box', 'bottles', 'cursor', 'title', 'buttons'], anchor: 'gba-menus', description: msg('gba:intro') },
  { label: msg('gba:group.text'), keywords: ['english', 'translation', 'story', 'ending', 'credits'], anchor: 'gba-text', description: msg('gba:intro') },
  { label: msg('gba:group.sound'), keywords: ['voice', 'shouts', 'harp', 'sound'], anchor: 'gba-sound', description: msg('gba:intro') },
  { label: msg('gba:group.saving'), keywords: ['save', 'quit', 'sleep', 'saved place'], anchor: 'gba-saving', description: msg('gba:intro') },
];

const GbaPage = () => {
  const { settings, patch } = useSettings<AppSettings>();
  return <GbaSettings settings={settings} onChange={patch} />;
};

export default GbaPage;
export { meta, searchEntries };
