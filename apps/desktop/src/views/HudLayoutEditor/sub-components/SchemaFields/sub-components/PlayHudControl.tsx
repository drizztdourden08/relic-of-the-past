/* @layer renderer-components @kind component */
import { Box, Field, SegmentedControl, Select } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { PLAY_HUD_MODES } from '../behavior/controls.constants';
import { playHudMode } from '../behavior/play-hud-mode';
import type { FieldControlProps } from '../SchemaFields.type';

const PlayHudControl = (props: FieldControlProps) => {
  const t = useT();
  const text = useText();
  const { label, hint, value, onChange } = props;
  const { screenNodes } = useLayoutRefs();

  return (
    <Field size="sm" label={label} hint={hint}>
      <Box className="hud-inspect__group">
        <SegmentedControl
          size="sm"
          aria-label={label}
          value={playHudMode(value)}
          options={PLAY_HUD_MODES.map((entry) => ({ value: entry.value, label: text(entry.label) }))}
          onChange={(next) => onChange(next === 'chosen' ? [] : next)}
        />
        {Array.isArray(value) && (
          <Select
            size="sm"
            searchable
            aria-label={t('hud-editor:play-hud.pick')}
            values={value.map(String)}
            options={screenNodes.map(({ id, name }) => ({ value: id, label: name, description: id }))}
            onValuesChange={(next) => onChange([...next])}
          />
        )}
      </Box>
    </Field>
  );
};

export { PlayHudControl };
