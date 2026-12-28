/* @layer renderer-components @kind component */
import variableIcon from '@iconify-icons/lucide/variable';
import { Box } from '@drizztdourden08/tessera/primitives';
import { DropdownMenu } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { INPUT_MARK } from '@app/hud-layout-editing/part-edits';
import { fittingInputs, slotStart } from '@app/hud-layout-editing/part-slots';
import type { MenuGroup } from '@drizztdourden08/tessera/composites';
import type { SlotViewProps } from '../InputSlot.type';

const OpenSlot = (props: SlotViewProps) => {
  const t = useT();
  const { kinds, label, value, onChange, accepts, slots: { inputs, samples, add }, children } = props;
  const start = slotStart({ kinds, label, value, taken: inputs.map(({ name }) => name) });

  const groups: readonly MenuGroup[] = [
    {
      id: 'inputs',
      label: t('hud-editor:panel.part-inputs'),
      items: fittingInputs({ inputs, samples, kinds, accepts }).map(({ name, kind }) => ({
        id: name, label: name, onSelect: () => onChange(`${INPUT_MARK}${name}`, kind),
      })),
    },
    {
      id: 'new',
      items: start === null ? [] : [{
        id: 'new-input',
        icon: 'plus',
        label: t('hud-editor:part-slot.new'),
        onSelect: () => {
          add(start.input, start.value);
          onChange(`${INPUT_MARK}${start.input.name}`, start.input.kind);
        },
      }],
    },
  ];
  const offered = groups.filter(({ items }) => items.length > 0);

  if (offered.length === 0) return children;
  return (
    <Box className="hud-slot">
      <Box className="hud-slot__field">{children}</Box>
      <Box className="hud-slot__menu">
        <DropdownMenu
          trigger={{ label: t('hud-editor:part-slot.use', { label }), icon: variableIcon, iconOnly: true }}
          variant="ghost"
          size="xs"
          align="end"
          groups={offered}
        />
      </Box>
    </Box>
  );
};

export { OpenSlot };
