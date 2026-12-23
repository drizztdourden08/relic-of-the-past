/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { slotName } from '@rotp/input-mapping';
import type { SlotClashesProps } from './slot-clashes.type';

const SlotClashes = ({ clashes, nameOf, onClear }: SlotClashesProps) => {
  const t = useT();
  if (clashes.length === 0) return null;

  return (
    <Box className="modern-tab__clash">
      <Text variant="caption" className="modern-tab__clash-title">
        {t('profiles:controls.clash.note')}
      </Text>
      {clashes.map((clash) => {
        const slot = slotName(clash.slot.index);
        const name = nameOf(clash.other);
        const cleared = clash.other.kind === 'function' ? name : slot;
        return (
          <Box key={`${clash.slot.index}:${name}`} className="modern-tab__clash-row">
            <Text className="modern-tab__clash-slot">{t('profiles:controls.clash.row', { label: slot, name })}</Text>
            <Button variant="tertiary" size="sm" onClick={() => onClear(clash)}>
              {t('profiles:controls.clash.clear', { name: cleared })}
            </Button>
          </Box>
        );
      })}
    </Box>
  );
};

export { SlotClashes };
