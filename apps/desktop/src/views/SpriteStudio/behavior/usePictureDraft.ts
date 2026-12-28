/* @layer renderer-hooks @kind logic */
import { useCallback, useEffect, useMemo, useReducer } from 'react';
import type { StudioReplacement } from '../SpriteStudio.type';
import { artHistory } from './art-history';
import { mergedArt } from './merged-art';
import type { ArtHistory, StudioArt } from './studio-art.type';

const startOf = (art: StudioArt): ArtHistory => ({ saved: art, past: [], present: art, future: [] });

const usePictureDraft = (game: StudioArt, replacement: StudioReplacement | undefined) => {
  const saved = useMemo(() => mergedArt(game, replacement), [game, replacement]);
  const [history, step] = useReducer(artHistory, saved, startOf);

  useEffect(() => {
    step({ type: 'saved', art: saved });
  }, [saved]);

  return {
    saved,
    art: history.present,
    changes: history.past.length,
    canRedo: history.future.length > 0,
    commit: useCallback((art: StudioArt) => step({ type: 'commit', art }), []),
    amend: useCallback((art: StudioArt) => step({ type: 'amend', art }), []),
    undo: useCallback(() => step({ type: 'undo' }), []),
    redo: useCallback(() => step({ type: 'redo' }), []),
  };
};

export { usePictureDraft };
