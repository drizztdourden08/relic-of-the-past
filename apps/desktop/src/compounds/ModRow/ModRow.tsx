/* @layer renderer-components @kind component */
import { Disclosure, Flex, Icon, Stack, Tag, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import type { ModRowProps } from './ModRow.type';
import { ModRowDetails } from './sub-components/ModRowDetails';
import { ModRowNotes } from './sub-components/ModRowNotes';
import './ModRow.css';

const ModRow = (props: ModRowProps) => {
  const { name, byline, level, levelNote, description, adds, notes, on, disabled, onChange, switchLabel, asksLabel, buttons, handle } = props;
  const asking = notes.filter(({ asks }) => asks);

  return (
    <Stack gap="xs" className="mod-row">
      <Flex gap="sm" align="start">
        <Flex gap="sm" align="center" className="mod-row__lead">
          {handle}
          <Toggle checked={on} disabled={disabled} onChange={onChange} aria-label={switchLabel} />
        </Flex>
        <Disclosure
          className="mod-row__more"
          wrapEnd
          summary={<Flex gap="sm" align="baseline" wrap><Text>{name}</Text><Text variant="caption">{byline}</Text></Flex>}
          end={(
            <Flex gap="sm" align="center">
              {asking.length > 0 && <Icon name="triangle-alert" role="img" aria-label={asksLabel} />}
              <Tag>{level}</Tag>
            </Flex>
          )}
        >
          <ModRowDetails levelNote={levelNote} description={description} adds={adds} notes={notes.filter(({ asks }) => !asks)} buttons={buttons} />
        </Disclosure>
      </Flex>
      <ModRowNotes notes={asking} />
    </Stack>
  );
};

export { ModRow };
