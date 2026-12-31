/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { Callout, Flex, List, ListItem, Stack, Tag, Text } from '@drizztdourden08/tessera/primitives';
import { useModQuestion } from './behavior/useModQuestion';

const ModQuestion = () => {
  const t = useT();
  const { shown, busy, yes, no } = useModQuestion();
  if (shown === null) return null;
  const { title, byline, level, source, facts, warnings, confirm } = shown;

  return (
    <Dialog open title={title} message={byline} confirmLabel={confirm} cancelLabel={t('mods:ask.cancel')} confirmDisabled={busy} onConfirm={yes} onCancel={no}>
      <Stack gap="sm">
        <Flex gap="sm"><Tag>{level}</Tag></Flex>
        <Text as="p">{source}</Text>
        <List>
          {facts.map((fact) => <ListItem key={fact}>{fact}</ListItem>)}
        </List>
        {warnings.map((warning) => <Callout key={warning} tone="warning">{warning}</Callout>)}
      </Stack>
    </Dialog>
  );
};

export { ModQuestion };
