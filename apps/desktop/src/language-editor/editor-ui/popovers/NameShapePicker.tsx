/* @layer renderer-components @kind component */
import { Flex, Text } from '@drizztdourden08/tessera/primitives';
import { ShapeButton } from './ShapeButton';
import type { NameShapePickerProps } from './VariablePopover.type';

const NameShapePicker = (props: NameShapePickerProps) => {
  const { label, options, active, onPick } = props;
  return (
    <Flex gap="2xs" align="center" wrap role="group" aria-label={label}>
      <Text as="span" variant="caption" tone="muted">{label}</Text>
      {options.map((option) => (
        <ShapeButton key={option.id} option={option} active={option.id === active} onPick={onPick} />
      ))}
    </Flex>
  );
};

export { NameShapePicker };
