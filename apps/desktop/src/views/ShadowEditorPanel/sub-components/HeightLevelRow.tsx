/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Icon, IconButton, TextInput, NumberInput } from '@drizztdourden08/tessera/primitives';
import { heightLevelLabel } from '@app/shadow-editor';
import { HeightSwatch } from './HeightSwatch';
import type { HeightLevelRowProps } from './HeightLevelRow.type';

const HeightLevelRow = ({ index, label, value, onUpdate, onRemove }: HeightLevelRowProps) => {
  const t = useT();
  const text = useText();
  return (
  <Box className="height-level-editor__item">
    <HeightSwatch className="height-level-editor__swatch" level={value} />
    <TextInput
      className="height-level-editor__name"
      value={text(heightLevelLabel(label))}
      onChange={(e) => onUpdate(index, { label: e.target.value })}
    />
    <NumberInput
      className="height-level-editor__value"
      value={value}
      min={0}
      max={1}
      step={0.05}
      onChange={(v) => {
        if (!isNaN(v)) onUpdate(index, { value: Math.min(1, Math.max(0, v)) });
      }}
    />
    <IconButton variant="ghost" tone="danger" size="xs" label={t('views-shadow-editor:heightLevels.remove')} onClick={() => onRemove(index)}>
      <Icon name="x" />
    </IconButton>
  </Box>
  );
};

export { HeightLevelRow };
