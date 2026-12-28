/* @layer renderer-hooks @kind logic */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import type { PackPreviewResult, PackPreviewSession, SpriteStudioHost, StudioEntry, StudioPack } from '../SpriteStudio.type';
import { usePreviewClock } from './usePreviewClock';

type GamePreviewParams = { startPreview: SpriteStudioHost['startPreview']; pack: StudioPack; entry: StudioEntry };

type PreviewSource = 'pack' | 'game';

type PreviewFailure = Extract<PackPreviewResult, { ok: false }>['failure'];

const useGamePreview = ({ startPreview, pack, entry }: GamePreviewParams) => {
  const request = useRef({ pack, target: entry.target, screens: entry.screens });
  const [session, setSession] = useState<PackPreviewSession | null>(null);
  const [failure, setFailure] = useState<PreviewFailure | null>(null);
  const [frame, setFrame] = useState<RgbaImage | null>(null);
  const [source, setSource] = useState<PreviewSource>('pack');

  useEffect(() => {
    const run: { live: boolean; session: PackPreviewSession | null } = { live: true, session: null };
    void startPreview(request.current).then((started) => {
      if (!started.ok) {
        if (run.live) setFailure(started.failure);
        return;
      }
      if (!run.live) {
        started.session.stop();
        return;
      }
      run.session = started.session;
      setSession(started.session);
    });
    return () => {
      run.live = false;
      run.session?.stop();
    };
  }, [startPreview]);

  usePreviewClock(session, setFrame);

  const startAgain = useCallback(() => { session?.startAgain(); }, [session]);

  const show = useCallback(async (next: PreviewSource) => {
    if (!session) return;
    setSource(next);
    await session.showPack(next === 'pack');
    if (!request.current.target) session.startAgain();
  }, [session]);

  const refusal = session?.refusals.find(({ target }) => target === entry.id) ?? null;

  return { place: session?.place ?? null, refusal, failure, frame, source, show, startAgain };
};

export { useGamePreview };
