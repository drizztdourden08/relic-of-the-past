/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { lastRules } from '@app/hide-draft';
import { RulesForm } from './RulesForm';

const OpenTable = () => {
  const t = useT();
  const [rules, setRules] = useState(lastRules.read);
  const open = (): void => {
    lastRules.keep(rules);
    hideAndSeek.open(rules);
  };
  return (
    <Stack gap="md">
      <Text as="p" tone="faint">{t('hide-and-seek:open.note')}</Text>
      <RulesForm rules={rules} onChange={setRules} />
      <Flex><Button variant="primary" onClick={open}>{t('hide-and-seek:tool.open')}</Button></Flex>
    </Stack>
  );
};

export { OpenTable };
