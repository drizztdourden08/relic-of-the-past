/* @layer renderer-components @kind component */
import { Flex } from '@drizztdourden08/tessera/primitives';
import { StatTile } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import type { PresetFactsProps } from '../PresetPicker.type';

/** The four counts of a plan: items, dungeons, story events and checks. */
const PresetFacts = ({ summary }: PresetFactsProps) => {
  const t = useT();
  const { items, dungeons, story, marked } = summary;

  return (
    <Flex gap="sm" wrap>
      <StatTile size="sm" label={t('save-studio-presets:facts.items')} value={items.length} />
      <StatTile size="sm" label={t('save-studio-presets:facts.dungeons', { count: dungeons.length })} value={dungeons.length} />
      <StatTile size="sm" label={t('save-studio-presets:facts.story')} value={story.length} />
      <StatTile size="sm" label={t('save-studio-presets:facts.checks')} value={marked} />
    </Flex>
  );
};

export { PresetFacts };
