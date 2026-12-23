/* @layer renderer-components @kind component */
import './VariableLine.css';
import { Text } from '@drizztdourden08/tessera/primitives';
import { shortNumber } from '@app/hud-layout-editing/short-number';
import type { VariableLineProps } from './VariableLine.type';

const VariableLine = (props: VariableLineProps) => {
  const { name, note, reading } = props;

  return (
    <Text className="hud-variable">
      <Text className="hud-variable__head">
        <Text className="hud-variable__name">{name}</Text>
        {reading !== undefined && <Text className="hud-variable__reading">{shortNumber(reading)}</Text>}
      </Text>
      <Text className="hud-variable__note">{note}</Text>
    </Text>
  );
};

export { VariableLine };
