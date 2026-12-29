/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, Callout, Flex, SegmentedControl, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useHideLobbyStore } from '@app/stores/hide-lobby-store';
import { useLobbyDraft } from '../behavior/useLobbyDraft';
import { LOBBY_WAYS } from '../HideAndSeek.constants';
import type { LobbyDraft } from '../HideAndSeek.type';
import { LobbyFields } from './LobbyFields';
import { RulesForm } from './RulesForm';

const LobbyStart = () => {
  const t = useT();
  const text = useText();
  const { status, failure } = useHideLobbyStore();
  const { draft, change, isReady, go } = useLobbyDraft();
  const { way, rules } = draft;
  return (
    <Stack gap="lg">
      <Text as="p" tone="faint">{t('hide-and-seek:open.note')}</Text>
      {failure !== null && <Callout tone="warning">{text(failure)}</Callout>}
      <SegmentedControl<LobbyDraft['way']>
        label={t('hide-and-seek:lobby.title')}
        value={way}
        options={LOBBY_WAYS.map((value) => ({ value, label: t(`hide-and-seek:lobby.way.${value}`) }))}
        onChange={(next) => change({ way: next })}
      />
      <LobbyFields draft={draft} onChange={change} />
      {way === 'open' && <RulesForm rules={rules} onChange={(next) => change({ rules: next })} />}
      <Flex>
        <Button variant="primary" disabled={!isReady} loading={status !== 'off'} onClick={go}>{t(way === 'open' ? 'hide-and-seek:lobby.way.open' : 'hide-and-seek:tool.join')}</Button>
      </Flex>
    </Stack>
  );
};

export { LobbyStart };
