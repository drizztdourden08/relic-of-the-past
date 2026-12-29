/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Slider, Text } from '@drizztdourden08/tessera/primitives';
import { balancedShares, fieldValueIs } from '@rotp/randomizer';
import type { FieldControlProps } from '../SettingBlock.type';

const percentText = (share: number): string => `${share} %`;

const SharesControl = ({ field, value, onChange }: FieldControlProps) => {
  const text = useText();
  if (field.kind !== 'shares' || !fieldValueIs.shares(value)) return null;
  return (
    <Box className="setting-block__shares">
      {field.of.map((part) => {
        const label = text(part.label);
        return (
          <Box key={part.value} className="setting-block__share">
            <Text className="setting-block__share-name">{label}</Text>
            <Slider
              aria-label={label}
              value={value[part.value] ?? 0}
              min={0}
              max={100}
              formatValue={percentText}
              onChange={(next) => onChange?.(balancedShares(value, part.value, next))}
            />
          </Box>
        );
      })}
    </Box>
  );
};

export { SharesControl };
