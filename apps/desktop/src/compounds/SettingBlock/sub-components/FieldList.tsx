/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { FieldControl } from './FieldControl';
import type { FieldValue } from '@rotp/randomizer';
import type { FieldListProps } from '../SettingBlock.type';

const FieldList = ({ fields, values, onChange }: FieldListProps) => {
  const text = useText();
  return (
    <Box className="setting-block__fields">
      {Object.entries(fields).map(([id, field]) => {
        const value = values[id];
        if (value === undefined || field.shown?.(values) === false) return null;
        const label = text(field.label);
        return (
          <Box key={id} className="setting-block__field">
            <Box className="setting-block__label">
              <Text className="setting-block__caption">{label}</Text>
              {field.help !== undefined && <Text className="setting-block__help">{text(field.help)}</Text>}
            </Box>
            <FieldControl
              field={field}
              value={value}
              label={label}
              onChange={onChange === undefined ? undefined : (next: FieldValue) => onChange(id, next)}
            />
          </Box>
        );
      })}
    </Box>
  );
};

export { FieldList };
