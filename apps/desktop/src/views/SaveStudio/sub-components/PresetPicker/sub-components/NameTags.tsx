/* @layer renderer-components @kind component */
import { Flex, Stack, Tag, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { SHOWN_NAMES } from '../PresetPicker.constants';
import type { NameTagsProps } from '../PresetPicker.type';

/** One list of the preview: a heading, the first names as tags, and a count of the rest. */
const NameTags = ({ title, names, tone }: NameTagsProps) => {
  const t = useT();
  const shown = names.slice(0, SHOWN_NAMES);
  const rest = names.length - shown.length;

  return (
    <Stack gap="xs">
      <Text variant="overline">{title}</Text>
      <Flex gap="xs" align="center" wrap>
        {shown.map((name, index) => <Tag key={`${index}:${name}`} variant="urgency" color={tone} fill="tint">{name}</Tag>)}
        {names.length === 0 && <Text variant="caption" tone="faint">{t('save-studio-presets:list.none')}</Text>}
        {rest > 0 && <Text variant="caption" tone="faint">{t('save-studio-presets:list.more', { count: rest })}</Text>}
      </Flex>
    </Stack>
  );
};

export { NameTags };
