/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { liveSettingsNow } from '@rotp/game-core';
import { isModPack } from '@rotp/mods';
import { swapPlayerSprite } from '@app/settings-effects/swap-player-sprite';
import { useModsStore } from '@app/stores/mods-store';
import { setPacksOn } from './set-packs-on';
import { showsPack } from './shows-pack';

const useModPacks = (main: boolean): void => {
  const { asked, contents, packsOn } = useModsStore();
  const packsKey = packsOn.join();

  useEffect(() => {
    if (main) setPacksOn((asked?.ids ?? []).flatMap((id) => contents[id] ?? []));
  }, [asked, contents, main]);

  useEffect(() => {
    const worn = liveSettingsNow()?.linkSprite ?? null;
    if (main && worn !== null && isModPack(worn)) void swapPlayerSprite(showsPack(worn) ? worn : null);
  }, [main, packsKey]);
};

export { useModPacks };
