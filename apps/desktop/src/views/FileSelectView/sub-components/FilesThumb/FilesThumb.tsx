/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { FRESH_MENU, layoutMenu, menuScope, withPalette } from '@rotp/hud';
import { sampleFilesData } from '@app/file-select';
import { useHudWords } from '@app/hooks/useHudWords';
import { HudBox } from '@app/primitives/HudBox';
import { getSpritesBase } from '@rotp/game-data';
import { HudNodeRenderer } from '../../../../compounds/HudNodeRenderer';
import { THUMB_CONTENT, THUMB_PAGE, THUMB_SCALE, THUMB_VIEW } from './FilesThumb.constants';
import type { FilesThumbProps } from './FilesThumb.type';
import './FilesThumb.css';

const FilesThumb = ({ layout }: FilesThumbProps) => {
  const words = useHudWords();
  const { files } = withPalette(layout);
  const drawn = useMemo(() => {
    if (!files) return null;
    const state = { ...FRESH_MENU, path: [THUMB_PAGE] };
    const { placed, view } = layoutMenu(files, state, { data: sampleFilesData(THUMB_PAGE, THUMB_VIEW, {}), size: THUMB_VIEW, words });
    return { placed, focus: view.focused, numbers: { ...menuScope(state, view).numbers } };
  }, [files, words]);

  return (
    <HudBox className="files-thumb" aria-hidden>
      {drawn && (
        <HudNodeRenderer
          nodes={drawn.placed} scale={THUMB_SCALE} content={THUMB_CONTENT} spritesBase={getSpritesBase()} dataScope={drawn.numbers}
          words={words} menu={{ focus: drawn.focus, veil: files?.veil }}
        />
      )}
    </HudBox>
  );
};

export { FilesThumb };
