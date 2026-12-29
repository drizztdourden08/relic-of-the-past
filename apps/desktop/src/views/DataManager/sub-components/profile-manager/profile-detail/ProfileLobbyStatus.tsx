/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { useState } from 'react';
import { Button, Flex, ProgressBar, Spinner, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { useLobbyStatusStore } from '@drizztdourden08/brock-randomizer/renderer';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { buildLobbyFacts } from './build-lobby-facts';
import { convertToLocal } from './convert-to-local';
import { lobbyStatusLine } from './lobby-status-line';
import type { ProfileLobbyStatusProps } from './lobby-status-line.type';

const ProfileLobbyStatus = ({ profile }: ProfileLobbyStatusProps) => {
  const t = useT();
  const streaming = useStreamerMode();
  const membership = useLobbyStatusStore((state) => state.members[profile.id]);
  const live = useLobbyStatusStore((state) => state.live[profile.id]);
  const [converting, setConverting] = useState(false);
  if (membership === undefined) return null;
  const line = lobbyStatusLine(membership, live, t);

  const changeToLocal = () => {
    setConverting(true);
    void convertToLocal(profile).finally(() => setConverting(false));
  };

  return (
    <Stack gap="sm" className="profile-lobby-status">
      <Flex gap="sm" align="center" wrap>
        {line.busy && <Spinner size="sm" />}
        <Text tone={line.tone === 'neutral' ? undefined : line.tone}>{line.text}</Text>
        {line.why !== undefined && line.why !== '' && <Text tone="muted">{line.why}</Text>}
        {line.progress !== undefined && <ProgressBar value={line.progress} max={1} showValue />}
        {line.final && (
          <Button variant="secondary" size="sm" loading={converting} onClick={changeToLocal}>{t('data-manager:profile-manager.profile-lobby-status.change-to-local')}</Button>
        )}
      </Flex>
      <FactsPanel groups={[buildLobbyFacts(membership, profile.randomizer?.slotName ?? '', t, streaming)]} />
    </Stack>
  );
};

export { ProfileLobbyStatus };
