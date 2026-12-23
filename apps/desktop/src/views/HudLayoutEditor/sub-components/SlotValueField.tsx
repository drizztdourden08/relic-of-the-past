/* @layer renderer-components @kind component */
import { Box, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { useSlotScheme } from '@app/hud-layout-editing/slot-scheme';
import { SlotRefField } from './SlotRefField';
import { ValueField } from './ValueField';
import type { SlotValueFieldProps } from './SlotValueField.type';

const SlotValueField = (props: SlotValueFieldProps) => {
  const t = useT();
  const { label, value, onChange, glyphPacks, scope, insideRepeat } = props;
  const slots = useSlotScheme();
  const isFixed = typeof value === 'number';
  const live = insideRepeat ? 'index + 1' : '1';

  return (
    <Box className="hud-inspect__group">
      <SegmentedControl
        size="sm"
        aria-label={t('hud-editor:slot-value.mode', { label })}
        value={isFixed ? 'fixed' : 'live'}
        options={[
          { value: 'fixed', label: t('hud-editor:slot-value.fixed') },
          { value: 'live', label: t('hud-editor:slot-value.live') },
        ]}
        onChange={(mode) => onChange(mode === 'fixed' ? 1 : { from: 'data', expr: live })}
      />
      {isFixed ? (
        <SlotRefField label={label} value={value} onChange={onChange} slots={slots} glyphPacks={glyphPacks} />
      ) : (
        <ValueField label={label} value={value} onChange={onChange} scope={scope} insideRepeat={insideRepeat} />
      )}
    </Box>
  );
};

export { SlotValueField };
