/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { heightLevelLabel } from '@app/shadow-editor';
import { useShadowEditorStore } from '@app/stores/shadow-editor-store';
import { HeightSwatch } from './HeightSwatch';
import type { HeightLevelPickerProps } from './HeightLevelPicker.type';
import './HeightLevelPicker.css';

const HeightLevelPicker = ({ value, onChange }: HeightLevelPickerProps) => {
  const text = useText();
  const heightLevels = useShadowEditorStore((s) => s.heightLevels);

  return (
    <Box className="height-level-picker">
      {heightLevels.map((level, i) => {
        const label = text(heightLevelLabel(level.label));
        const active = Math.abs(value - level.value) < 0.005;
        return (
          <Pressable
            key={i}
            className={`height-level-picker__btn${active ? ' height-level-picker__btn--active' : ''}`}
            aria-pressed={active}
            onClick={() => onChange(level.value)}
            title={`${label} (${level.value})`}
          >
            <HeightSwatch className="height-level-picker__swatch" level={level.value} />
            <Text className="height-level-picker__label">{label}</Text>
          </Pressable>
        );
      })}
    </Box>
  );
};

export { HeightLevelPicker };
