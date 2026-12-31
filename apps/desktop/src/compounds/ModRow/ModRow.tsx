/* @layer renderer-components @kind component */
import { Button, Callout, Card, Flex, Icon, Stack, Tag, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import type { ModRowProps } from './ModRow.type';

const ModRow = (props: ModRowProps) => {
  const { name, byline, level, levelNote, description, adds, place, notes, on, disabled, onChange, switchLabel, buttons } = props;
  return (
    <Card title={name} subtitle={byline} actions={<Tag>{level}</Tag>}>
      <Stack gap="sm">
        {description !== '' && <Text as="p">{description}</Text>}
        {adds !== null && <Text as="p" variant="caption">{adds}</Text>}
        <Text as="p" variant="caption">{levelNote}</Text>
        {place !== null && <Text as="p" variant="caption">{place}</Text>}
        {notes.map(({ tone, text, action }) => (
          <Callout key={text} tone={tone} action={action === null ? undefined : <Button size="sm" variant="secondary" onClick={action.run}>{action.label}</Button>}>{text}</Callout>
        ))}
        <Flex gap="sm" wrap align="center">
          <Toggle checked={on} disabled={disabled} onChange={onChange} label={switchLabel} />
          {buttons.map(({ id, label, icon, run, disabled: still }) => (
            <Button key={id} size="sm" variant="secondary" icon={<Icon name={icon} />} disabled={still} onClick={run}>{label}</Button>
          ))}
        </Flex>
      </Stack>
    </Card>
  );
};

export { ModRow };
