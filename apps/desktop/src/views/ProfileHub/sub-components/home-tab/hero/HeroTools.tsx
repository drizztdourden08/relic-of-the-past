/* @layer renderer-components @kind component */
import { nav, useShowFlagsStore, useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import { HIDE_AND_SEEK_SCREEN } from '@app/hide-draft';
import { PLAY_TOGETHER_SCREEN } from '@app/views/PlayTogether';
import type { HeroToolsProps } from './hero.type';

const HeroTools = ({ canRevealFolder, onOpenFolder, onImportSram }: HeroToolsProps) => {
  const t = useT();
  const isDeveloper = useShowFlagsStore((s) => s.flags.developer === true);
  return (
  <>
    {isDeveloper && (
      <Button variant="secondary" size="sm" icon={<Icon name="eye-off" />} onClick={() => nav.open(HIDE_AND_SEEK_SCREEN)}>
        {t('hide-and-seek:title')}
      </Button>
    )}
    {isDeveloper && (
      <Button variant="secondary" size="sm" icon={<Icon name="users" />} onClick={() => nav.open(PLAY_TOGETHER_SCREEN)}>
        {t('play-together:title')}
      </Button>
    )}
    {canRevealFolder && (
      <Button variant="secondary" size="sm" icon={<Icon name="folder-open" />} onClick={onOpenFolder} title={t('compounds:profile-hero.open-this-profile-s-folder')}>
        {t('compounds:profile-hero.folder')}
      </Button>
    )}
    <Button variant="secondary" size="sm" icon={<Icon name="download" />} onClick={onImportSram} title={t('compounds:profile-hero.import-a-raw-sram-save')}>
      {t('compounds:profile-hero.import')}
    </Button>
  </>
  );
};

export { HeroTools };
