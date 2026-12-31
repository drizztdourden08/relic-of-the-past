/* @layer renderer-components @kind component */
import { Button, Flex, Icon, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { ModRowDetailsProps } from '../ModRow.type';
import { ModRowNotes } from './ModRowNotes';

const ModRowDetails = (props: ModRowDetailsProps) => {
  const { levelNote, description, adds, notes, buttons } = props;
  return (
    <Stack gap="sm">
      {description !== '' && <Text as="p">{description}</Text>}
      {adds !== null && <Text as="p" variant="caption">{adds}</Text>}
      {levelNote !== null && <Text as="p" variant="caption">{levelNote}</Text>}
      <ModRowNotes notes={notes} />
      <Flex gap="sm" wrap align="center">
        {buttons.map(({ id, label, icon, run, disabled }) => (
          <Button key={id} size="sm" variant="secondary" icon={<Icon name={icon} />} disabled={disabled} onClick={run}>{label}</Button>
        ))}
      </Flex>
    </Stack>
  );
};

export { ModRowDetails };
