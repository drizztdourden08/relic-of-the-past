/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Flex, Status, Text } from '@drizztdourden08/tessera/primitives';
import { usePackSwitchOff } from '../behavior/usePackSwitchOff';
import type { PackUsersProps } from '../PackHeader.type';

const PackUsers = ({ packId }: PackUsersProps) => {
  const t = useT();
  const { users, busy, status, switchOff } = usePackSwitchOff(packId);
  const names = users.map(({ name }) => name).join(', ');

  return (
    <Flex gap="sm" align="center" wrap>
      <Status tone={users.length > 0 ? 'success' : 'neutral'}>
        {users.length > 0 ? t('data-manager:name-layers.used-by', { names }) : t('data-manager:name-layers.unused')}
      </Status>
      {users.map((profile) => (
        <Button key={profile.id} variant="secondary" size="sm" disabled={busy} onClick={() => { void switchOff(profile); }}>
          {t('data-manager:name-layers.switch-off', { name: profile.name })}
        </Button>
      ))}
      {status === null ? null : <Text as="span" variant="caption" tone="muted">{status}</Text>}
    </Flex>
  );
};

export { PackUsers };
