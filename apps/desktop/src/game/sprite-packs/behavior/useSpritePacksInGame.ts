/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useProfilesStore, useSettingsStore } from '@drizztdourden08/brock-react';
import { getModule } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import { useModSpritePacks } from '@app/mods/content/useModSpritePacks';
import { useSpritePacksStore } from '@app/stores/sprite-packs-store';
import { prepareGameSprites } from '../prepare-game-sprites';
import { pushGameSprites } from '../push-game-sprites';
import { pushedKey } from '../pushed-key';
import { showItemPictures } from '../show-item-pictures';
import { NO_PACK_IDS } from '../sprite-packs.constants';
import { spritePacksAllowed } from '../sprite-packs-allowed';
import { spritesKey } from '../sprites-key';
import { useInstalledSpriteChanges } from './useInstalledSpriteChanges';

const useSpritePacksInGame = (isRunning: boolean): void => {
  const store = useSettingsStore<AppSettings>();
  const hydrated = store((s) => s.hydrated);
  const allowed = store((s) => spritePacksAllowed(s.settings));
  const romFile = useProfilesStore((s) => s.active?.romFile ?? '');
  const packsKey = useModSpritePacks();
  const revision = useSpritePacksStore((s) => s.revision);
  useInstalledSpriteChanges();

  useEffect(() => {
    const module = isRunning && hydrated ? getModule() : null;
    if (!module) return undefined;
    const choice = { romFile, packIds: allowed && packsKey !== '' ? packsKey.split('\n') : NO_PACK_IDS };
    if (pushedKey.of(module) === spritesKey(choice)) return undefined;
    let live = true;
    void prepareGameSprites(choice).then((sprites) => {
      if (!live) return;
      pushGameSprites(module, sprites);
      void showItemPictures(romFile, sprites);
    });
    return () => { live = false; };
  }, [allowed, hydrated, isRunning, packsKey, revision, romFile]);
};

export { useSpritePacksInGame };
