/* @layer renderer-hooks @kind hook */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { hostApi } from '@drizztdourden08/brock-react';
import { isMobileHost } from '@app/platform/is-mobile-host';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { followOf } from '../bxel/follow-of';
import { openBxelSession } from '../bxel/open-bxel-session';
import { packWithBxel } from '../bxel/pack-with-bxel';
import type { BxelSession, StudioBxelHost } from '../bxel/studio-bxel.type';
import { takeFromBxel } from '../bxel/take-from-bxel';
import { useStudioTask } from './useStudioTask';

type StudioBxelParams = { romFile: string; packs: readonly StudioPack[]; savePack: (pack: StudioPack) => Promise<void> };

const useStudioBxel = ({ romFile, packs, savePack }: StudioBxelParams): StudioBxelHost | undefined => {
  const run = useStudioTask();
  const [session, setSession] = useState<BxelSession | null>(null);
  const live = useRef<{ session: BxelSession | null; packs: readonly StudioPack[] }>({ session: null, packs });
  const api = isMobileHost() ? null : hostApi();
  useEffect(() => { live.current.packs = packs; }, [packs]);

  const follow = useCallback((next: BxelSession | null) => {
    live.current.session = next;
    setSession(next);
  }, []);

  const packOf = useCallback((packId: string | undefined) => live.current.packs.find(({ id }) => id === packId), []);

  const open = useCallback((pack: StudioPack, targetId: string) => {
    void run(async () => follow(await openBxelSession(pack, targetId, romFile)), undefined);
  }, [follow, romFile, run]);

  const stopFollowing = useCallback(() => {
    follow(null);
    void api?.stopBxel();
  }, [api, follow]);

  const onSaved = useCallback((folder: string, fileName: string) => {
    void run(async () => {
      const { session: now } = live.current;
      const taken = now?.folder === folder ? await takeFromBxel(now, fileName) : null;
      const pack = packOf(now?.packId);
      if (!now || !taken || !pack || live.current.session !== now) return;
      const touched = new Set([...now.touched, ...Object.keys(taken.cells), ...Object.keys(taken.palettes)]);
      const next = { ...now, touched, returned: taken.returned };
      follow(next);
      await savePack(packWithBxel(pack, next, taken));
    }, undefined);
  }, [follow, packOf, run, savePack]);

  const takeBack = useCallback(() => {
    const { session: now } = live.current;
    const pack = packOf(now?.packId);
    if (!now || !pack) return;
    follow({ ...now, returned: null });
    void savePack(packWithBxel(pack, now, { cells: {}, palettes: {} }));
  }, [follow, packOf, savePack]);

  useEffect(() => api?.onBxelSaved(onSaved), [api, onSaved]);
  useEffect(() => () => { void api?.stopBxel(); }, [api]);

  return useMemo(() => {
    if (!api) return undefined;
    return { follow: session && followOf(session), open, stopFollowing, takeBack };
  }, [api, open, session, stopFollowing, takeBack]);
};

export { useStudioBxel };
