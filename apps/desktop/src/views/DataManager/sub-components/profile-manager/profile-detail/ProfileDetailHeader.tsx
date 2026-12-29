/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, Flex, Icon, Stack, Status, Text, Title } from '@drizztdourden08/tessera/primitives';
import { copyRace } from '@app/game/race/copy-race';
import { MODE_BADGE_MESSAGES } from '@app/compounds/ModeBadge';
import { ProfileFolderButton } from './ProfileFolderButton';
import type { ProfileDetailHeaderProps } from './profile-detail.type';

const ProfileDetailHeader = (props: ProfileDetailHeaderProps) => {
  const t = useT();
  const text = useText();
  const { profile, mode, onOpen, onDelete } = props;

  const { race } = profile;

  return (
    <Flex className="profile-detail__header" justify="between" align="start" gap="md" wrap>
      <Stack gap="2xs" className="profile-detail__heading">
        <Flex gap="sm" align="center" wrap>
          <Title level={3}>{profile.name}</Title>
          {race !== undefined && <Status tone="primary" variant="pill">{t('race:title')}</Status>}
          <Status tone="primary" variant="pill">{text(MODE_BADGE_MESSAGES[mode])}</Status>
          {profile.automation && <Status tone="neutral" variant="pill">{t('data-manager:profile-manager.profile-detail-header.agent')}</Status>}
        </Flex>
        <Text variant="caption" tone="muted">{profile.romFile}</Text>
      </Stack>
      <Flex gap="sm" align="center" wrap>
        <Button variant="primary" icon={<Icon name="play" />} onClick={onOpen} disabled={profile.randomizer?.mode === 'archipelia'}>
          {t('data-manager:profile-manager.profile-detail-header.open-profile')}
        </Button>
        {race !== undefined && <Button variant="secondary" icon={<Icon name="copy" />} onClick={() => copyRace(race)}>{t('race:copy')}</Button>}
        <ProfileFolderButton profileId={profile.id} />
        <Button variant="danger" icon={<Icon name="trash-2" />} onClick={onDelete}>{t('data-manager:profile-manager.profile-detail-header.delete')}</Button>
      </Flex>
    </Flex>
  );
};

export { ProfileDetailHeader };
