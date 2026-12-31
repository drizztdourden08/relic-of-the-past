/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, Callout, EmptyState, Flex, Icon, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { FoundModRow } from './sub-components/FoundModRow';
import { problemText } from './behavior/problem-text';
import { useModsPage } from './behavior/useModsPage';

const ModsPage = () => {
  const t = useT();
  const text = useText();
  const { found, stops, on, off, toggle, lookAgain, addExample, openFolder } = useModsPage();

  return (
    <Stack gap="md">
      <Text as="p">{t('mods:note')}</Text>
      <Flex gap="sm" wrap>
        <Button variant="secondary" icon={<Icon name="refresh-cw" />} onClick={lookAgain}>{t('mods:look-again')}</Button>
        {openFolder !== null && <Button variant="secondary" icon={<Icon name="folder-open" />} onClick={openFolder}>{t('mods:open-folder')}</Button>}
        <Button variant="secondary" icon={<Icon name="plus" />} onClick={addExample}>{t('mods:add-example')}</Button>
      </Flex>
      {off !== null && <Callout tone="info">{t(`mods:off.${off}`)}</Callout>}
      {found.length === 0 && <EmptyState title={t('mods:empty')} message={t('mods:empty.hint')} />}
      {found.map((one) => (one.ok
        ? <FoundModRow key={one.id} mod={one.mod} stop={stops[one.id]} on={on.includes(one.id)} disabled={off !== null} onToggle={toggle} />
        : <Callout key={one.id} tone="warning" title={one.id}>{text(problemText(one.problem))}</Callout>))}
    </Stack>
  );
};

export { ModsPage };
