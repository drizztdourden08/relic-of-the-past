/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { Callout, Checkbox, Flex, List, ListItem, Stack, Tag, Text } from '@drizztdourden08/tessera/primitives';
import { useModQuestion } from './behavior/useModQuestion';

const ModQuestion = () => {
  const t = useT();
  const { shown, busy, agreed, agree, yes, no } = useModQuestion();
  if (shown === null) return null;
  const { title, byline, level, source, facts, risk, warnings, changes, confirm } = shown;

  return (
    <Dialog open title={title} message={byline} confirmLabel={confirm} cancelLabel={t('mods:ask.cancel')} confirmDisabled={busy || (risk !== null && !agreed)} onConfirm={yes} onCancel={no}>
      <Stack gap="sm">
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
    </Dialog>
  );
};

export { ModQuestion };
