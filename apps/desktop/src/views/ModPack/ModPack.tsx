/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Flex, Icon, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { ModPackProps } from './ModPack.type';
import { useModPack } from './behavior/useModPack';
import { PackFields } from './sub-components/PackFields';
import { PackFindings } from './sub-components/PackFindings';
import { PackSource } from './sub-components/PackSource';

const ModPack = (props: ModPackProps) => {
  const { onBack } = props;
  const t = useT();
  const { chosen, form, result, problem, change, takeMod, takeFolder, takePicture, save } = useModPack();
  const packed = result?.packed ?? null;

  return (
    <Stack gap="md">
      <Flex><Button variant="ghost" icon={<Icon name="arrow-left" />} onClick={onBack}>{t('mods-pack:back')}</Button></Flex>
      <Text as="p">{t('mods-pack:note')}</Text>
      <PackSource chosen={chosen} onMod={takeMod} onFolder={takeFolder} />
      {problem !== null && <Callout tone="danger">{problem}</Callout>}
      {chosen !== '' && <PackFields form={form} onChange={change} onPicture={takePicture} />}
      {result !== null && <PackFindings findings={result.findings} />}
      {packed !== null && <Text as="p" mono>{t('mods-pack:sum', { sum: packed.sha256 })}</Text>}
      {chosen !== '' && <Flex><Button variant="primary" icon={<Icon name="save" />} disabled={packed === null} onClick={save}>{t('mods-pack:save')}</Button></Flex>}
    </Stack>
  );
};

export { ModPack };
