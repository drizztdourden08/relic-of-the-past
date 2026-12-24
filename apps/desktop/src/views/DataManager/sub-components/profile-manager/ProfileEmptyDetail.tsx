/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState } from '@drizztdourden08/tessera/primitives';
import type { ProfileEmptyDetailProps } from './profile-manager.type';

const ProfileEmptyDetail = (props: ProfileEmptyDetailProps) => {
  const { romGap, onOpenRoms } = props;
  const t = useT();
  if (romGap === null) return <EmptyState message={t('data-manager:profile-manager.select-a-profile-double-click')} />;
  const missing = romGap === 'missing';

  return (
    <EmptyState
      title={missing ? t('data-manager:profile-manager.rom-missing.title') : t('data-manager:profile-manager.rom-not-ready.title')}
      message={missing ? t('data-manager:profile-manager.rom-missing.message') : t('data-manager:profile-manager.rom-not-ready.message')}
      action={<Button variant="primary" onClick={onOpenRoms}>{t('data-manager:profile-manager.go-to-roms')}</Button>}
    />
  );
};

export { ProfileEmptyDetail };
