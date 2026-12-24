/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Anchored, Box, EmptyState, NumberInput, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { SlotPickActions } from './SlotPickActions';
import type { SlotPickerPanelProps } from './SlotPickerPanel.type';
import { useT } from '@drizztdourden08/brock-react';

const SlotPickerPanel = (props: SlotPickerPanelProps) => {
  const t = useT();
  const { open, anchorRef, slotNumbers, onClose, onPickItem, onPickGlyph, onPickNumber } = props;
  const [manual, setManual] = useState(1);

  if (!open) return null;

  const numbers = [...new Set(slotNumbers)].sort((a, b) => a - b);
  const manualValid = Number.isFinite(manual);

  const pick = (handler: ((index: number) => void) | undefined, index: number): void => {
    handler?.(index);
    onClose();
  };

  return (
    <Anchored anchorRef={anchorRef} placement="bottom-start" layer="popover" className="sprite-picker" onDismiss={onClose}>
      <Box className="hud-slot-picker__manual">
        <Text className="hud-slot-picker__label">{t('hud-editor:slot-picker-panel.text.any-slot')}</Text>
        <NumberInput size="sm" className="hud-slot-picker__number" min={1} value={manual} onChange={setManual} />
        <SlotPickActions
          disabled={!manualValid}
          onPickNumber={onPickNumber && (() => pick(onPickNumber, manual))}
          onPickItem={() => pick(onPickItem, manual)}
          onPickGlyph={() => pick(onPickGlyph, manual)}
        />
      </Box>
      <Box className="hud-slot-picker__rows">
        {numbers.length === 0 ? (
          <EmptyState message={t('hud-editor:slot-picker-panel.message.no-scheme-previewed-type-a')} />
        ) : numbers.map((index) => (
          <Box key={index} className="hud-slot-picker__row">
            {onPickNumber ? (
              <Pressable className="hud-slot-picker__label" onClick={() => pick(onPickNumber, index)}>
                {t('hud-editor:slot-picker-panel.text.slot', { index })}
              </Pressable>
            ) : (
              <>
                <Text className="hud-slot-picker__label">{t('hud-editor:slot-picker-panel.text.slot', { index })}</Text>
                <SlotPickActions
                  index={index}
                  onPickItem={() => pick(onPickItem, index)}
                  onPickGlyph={() => pick(onPickGlyph, index)}
                />
              </>
            )}
          </Box>
        ))}
      </Box>
    </Anchored>
  );
};

export { SlotPickerPanel };
