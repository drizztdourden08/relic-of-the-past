/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import { captureGameFrameBlob } from '@rotp/game-core';
import { NOT_TAKEN } from '../LayoutMenuView.constants';
import type { GameSnapshot, GameSnapshotInput } from '../LayoutMenuView.type';

const useGameSnapshot = ({ wanted, drawn, session }: GameSnapshotInput): GameSnapshot => {
  const [snapshot, setSnapshot] = useState<GameSnapshot>(NOT_TAKEN);

  useEffect(() => {
    if (!drawn || !wanted) return;
    let live = true;
    let made: string | null = null;
    void captureGameFrameBlob().then((blob) => {
      if (!live) return;
      made = blob && URL.createObjectURL(blob);
      setSnapshot({ url: made, taken: true });
    });
    return () => {
      live = false;
      setSnapshot(NOT_TAKEN);
      if (made) URL.revokeObjectURL(made);
    };
  }, [drawn, session, wanted]);

  return snapshot;
};

export { useGameSnapshot };
