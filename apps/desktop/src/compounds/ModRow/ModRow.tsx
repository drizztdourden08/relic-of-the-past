/* @layer renderer-components @kind component */
import { Callout, Card, Flex, Stack, Tag, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import type { ModRowProps } from './ModRow.type';

const ModRow = (props: ModRowProps) => {
  const { name, byline, level, levelNote, description, adds, stop, on, disabled, onChange, switchLabel } = props;
  return (
    <Card title={name} subtitle={byline} actions={<Tag>{level}</Tag>}>
      <Stack gap="sm">
        {description !== '' && <Text as="p">{description}</Text>}
        {adds !== null && <Text as="p" variant="caption">{adds}</Text>}
        <Text as="p" variant="caption">{levelNote}</Text>
        {stop !== null && <Callout tone="danger">{stop}</Callout>}
        <Flex><Toggle checked={on} disabled={disabled} onChange={onChange} label={switchLabel} /></Flex>
      </Stack>
    </Card>
  );
};

export { ModRow };
