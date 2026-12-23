/* @layer renderer-components @kind component */
import { Box, Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { fieldChange, readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { valueName } from '../../../behavior/value-name';
import { fieldOptions } from '../behavior/field-options';
import { GROUP_KEY, OWNER_KEY, RAW_TAB_ID } from '../RawTab.constants';
import type { ByteFieldProps } from '../RawTab.type';

/** One field that names the selected byte: what it is, what it holds, the values it takes and the tab that edits it. */
const ByteField = ({ field, block, readOnly, change, onGoTo, tabOf }: ByteFieldProps) => {
  const t = useT();
  const value = readField(block, field);
  const fixed = readOnly || field.locked === true;
  const tab = tabOf(field.id);
  const home = tab !== null && tab.id !== RAW_TAB_ID ? tab : null;

  return (
    <Box className="save-studio__raw-field">
      <Text variant="label">{fieldName(field)}</Text>
      <Text variant="caption" tone="muted">{`${t(GROUP_KEY[field.group])}, ${t(OWNER_KEY[field.owner])}`}</Text>
      <Text mono numeric>{valueName(field, value)}</Text>
      <Flex gap="2xs" wrap>
        {fieldOptions(field).map((option) => (
          <Button
            key={option.value}
            size="xs"
            variant="secondary"
            active={option.value === value}
            aria-pressed={option.value === value}
            disabled={fixed || option.value === value}
            onClick={() => change(fieldChange(block, field, option.value))}
          >
            {option.label}
          </Button>
        ))}
      </Flex>
      {home !== null && (
        <Button size="xs" variant="tertiary" onClick={() => onGoTo(field.id)}>
          {t('save-studio-raw:byte.open', { tab: home.label })}
        </Button>
      )}
    </Box>
  );
};

export { ByteField };
