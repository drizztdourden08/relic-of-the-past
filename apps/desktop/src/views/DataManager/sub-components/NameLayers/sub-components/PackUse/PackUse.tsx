/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Inline, Status } from '@drizztdourden08/tessera/primitives';
import { usePackUsers } from '../../../usePackUsers';
import type { PackUseProps } from './PackUse.type';

const PackUse = ({ packId, profileName, busy, onSwitchOff }: PackUseProps) => {
  const t = useT();
  const users = usePackUsers()(packId);

  return (
    <Inline gap="sm" align="center" wrap>
      <Status tone={users.length > 0 ? 'success' : 'neutral'}>
        {users.length > 0
          ? t('data-manager:name-layers.used-by', { names: users.join(', ') })
          : t('data-manager:name-layers.unused')}
      </Status>
      {profileName !== null && (
        <Button variant="secondary" size="sm" disabled={busy} onClick={() => { void onSwitchOff(); }}>
          {t('data-manager:name-layers.switch-off', { name: profileName })}
        </Button>
      )}
    </Inline>
  );
};

export { PackUse };
