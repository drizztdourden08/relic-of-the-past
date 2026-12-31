/* @layer renderer-components @kind component */
import { useRef } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Button, Callout, Checkbox, Flex, List, ListItem, Stack, Tag, Text } from '@drizztdourden08/tessera/primitives';
import { useModQuestion } from './behavior/useModQuestion';

const ModQuestion = () => {
  const t = useT();
  const start = useRef<HTMLButtonElement>(null);
  const { shown, busy, agreed, agree, yes, no } = useModQuestion();
  if (shown === null) return null;
  const { title, byline, level, source, facts, risk, warnings, changes, confirm } = shown;

  const actions = (
    <>
      <Button variant="tertiary" onClick={no}>{t('mods:ask.cancel')}</Button>
      <Button ref={start} variant="primary" disabled={busy || (risk !== null && !agreed)} onClick={yes}>{confirm}</Button>
    </>
  );

  return (
    <DialogShell open title={title} titleWrap actions={actions} initialFocusRef={start} onClose={no}>
      <Stack gap="sm">
        <Text as="p" tone="dim">{byline}</Text>
        <Flex gap="sm"><Tag>{level}</Tag></Flex>
        <Text as="p">{source}</Text>
        {changes !== null && <Text as="p">{changes}</Text>}
        <List>
          {facts.map((fact) => <ListItem key={fact}>{fact}</ListItem>)}
        </List>
        {risk !== null && (
          <Callout tone="danger">
            <Stack gap="xs">
              <Text as="p">{risk}</Text>
              <Checkbox checked={agreed} onChange={agree} label={t('mods:ask.agree')} />
            </Stack>
          </Callout>
        )}
        {warnings.map((warning) => <Callout key={warning} tone="warning"><Text as="p">{warning}</Text></Callout>)}
      </Stack>
    </DialogShell>
  );
};

export { ModQuestion };
