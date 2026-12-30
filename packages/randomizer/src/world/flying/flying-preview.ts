/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { BOTH_LEVEL, ORIGINAL_LEVEL } from './flying-places.constants';
import { LEVELS, PEARL_WORDS } from './flying-preview.constants';
import type { BlockSetting } from '../setting-pattern';
import type { FlyingSetting } from './flying.type';

const spanOf = ([from, to]: FlyingSetting['some']): string => (from === to ? String(from) : `${from}-${to}`);

const placesLine = ({ light, dark, offered, some }: FlyingSetting): Text => msg('randomizer-world:block.flying.preview.places', {
  light: light.join(' '), dark: dark.join(' '), drawn: offered === 'by-seed' ? 'yes' : 'no', some: spanOf(some),
});

const knownLines = ({ level, been, crossing }: FlyingSetting): readonly Text[] => [
  ...(been === 'any' ? [] : [msg('randomizer-world:block.flying.preview.been', { worlds: been === 'both' ? 'both' : 'dark' })]),
  ...(level === BOTH_LEVEL && crossing === 'once-been' ? [msg('randomizer-world:block.flying.preview.once-been')] : []),
];

const flyingPreview = ({ common }: BlockSetting): readonly Text[] => {
  const setting = common as FlyingSetting;
  const { level, pearl } = setting;
  const first = msg('randomizer-world:block.flying.preview.level', { level: LEVELS.find((each) => each === level) ?? 'original' });
  if (level === ORIGINAL_LEVEL) return [first];
  const world = level === BOTH_LEVEL ? 'both' : 'dark';
  const last = msg('randomizer-world:block.flying.preview.pearl', { pearl: PEARL_WORDS[pearl] ?? 'needed', level: world });
  return [first, placesLine(setting), ...knownLines(setting), last];
};

export { flyingPreview };
