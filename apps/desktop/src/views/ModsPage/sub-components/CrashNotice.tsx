/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useModsStore } from '@app/stores/mods-store';
import type { CrashNoticeProps } from '../ModsPage.type';

const CrashNotice = (props: CrashNoticeProps) => {
  const { fresh, onStart } = props;
  const t = useT();
  const found = useModsStore((state) => state.found);
  const names = fresh.map((id) => {
    const one = found.find((read) => read.id === id);
    return one?.ok === true ? one.mod.manifest.name : id;
  });
  return (
    <Callout tone="warning" action={<Button size="sm" variant="secondary" onClick={onStart}>{t('mods:crashed.go')}</Button>}>
      <Stack gap="xs">
        <Text as="p">{t('mods:off.crashed')}</Text>
        {names.length > 0 && <Text as="p">{t('mods:crashed.new', { names })}</Text>}
      </Stack>
    </Callout>
  );
};

export { CrashNotice };
