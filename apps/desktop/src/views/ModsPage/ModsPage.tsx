/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, Callout, DropZone, EmptyState, Flex, Icon, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ModPack } from '@app/views/ModPack';
import { problemText } from '@app/mods/text/problem-text';
import { CrashNotice } from './sub-components/CrashNotice';
import { FoundModRow } from './sub-components/FoundModRow';
import { RMOD_ENDINGS } from './ModsPage.constants';
import { useModsPage } from './behavior/useModsPage';

const ModsPage = () => {
  const t = useT();
  const text = useText();
  const [isPacking, setIsPacking] = useState(false);
  const { rows, count, broken, off, crashed, swapNext, take, drop, lookAgain, addExample, startOthers, openFolder } = useModsPage();

  if (isPacking) return <ModPack onBack={() => setIsPacking(false)} />;
  return (
    <Stack gap="md">
      <Text as="p">{t('mods:note')}</Text>
      <DropZone accept={RMOD_ENDINGS} variant="inline" label={t('mods:install-file')} hint={t('mods:install-file.hint')} onDrop={drop} />
      <Flex gap="sm" wrap>
        <Button variant="secondary" icon={<Icon name="refresh-cw" />} onClick={lookAgain}>{t('mods:look-again')}</Button>
        {openFolder !== null && <Button variant="secondary" icon={<Icon name="folder-open" />} onClick={openFolder}>{t('mods:open-folder')}</Button>}
        <Button variant="secondary" icon={<Icon name="plus" />} onClick={addExample}>{t('mods:add-example')}</Button>
        <Button variant="secondary" icon={<Icon name="package" />} onClick={() => setIsPacking(true)}>{t('mods-pack:open')}</Button>
      </Flex>
      {off !== null && off !== 'crashed' && <Callout tone="info">{t(`mods:off.${off}`)}</Callout>}
      {off === 'crashed' && crashed !== null && <CrashNotice fresh={crashed} onStart={startOthers} />}
      {rows.length === 0 && broken.length === 0 && <EmptyState title={t('mods:empty')} message={t('mods:empty.hint')} />}
      {rows.map((row) => <FoundModRow key={row.mod.id} {...row} count={count} disabled={off !== null} onSwapNext={swapNext} onTake={take} />)}
      {broken.map(({ id, problem }) => <Callout key={id} tone="warning" title={id}>{text(problemText(problem))}</Callout>)}
    </Stack>
  );
};

export { ModsPage };
