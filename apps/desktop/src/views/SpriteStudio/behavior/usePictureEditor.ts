/* @layer renderer-hooks @kind logic */
import { useCallback, useMemo } from 'react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioReplacement } from '../SpriteStudio.type';
import { paintPicture } from './paint-picture';
import { paletteOfCell } from './palette-of-cell';
import { replacementOf } from './replacement-of';
import type { StudioArt } from './studio-art.type';
import { useEditorView } from './useEditorView';
import { usePaletteEdit } from './usePaletteEdit';
import { usePictureDraft } from './usePictureDraft';
import { usePictureTools } from './usePictureTools';
import { usePngTransfer } from './usePngTransfer';
import { usePoseClock } from './usePoseClock';

type PictureEditorParams = {
  target: SpriteTargetRecord;
  game: StudioArt;
  replacement: StudioReplacement | undefined;
  onSave: (replacement: StudioReplacement) => void;
};

const usePictureEditor = ({ target, game, replacement, onSave }: PictureEditorParams) => {
  const view = useEditorView(target);
  const draft = usePictureDraft(game, replacement);
  const tools = usePictureTools({ target, layout: view.layout, draft });
  const palette = usePaletteEdit({ target, art: draft.art, game, cell: tools.cell, commit: draft.commit });
  const clock = usePoseClock({ frames: view.frames, poseId: view.pose?.id, onPose: view.setPoseId });
  const png = usePngTransfer({ target, layout: view.layout, art: draft.art, fileName: target.name, commit: draft.commit });
  const paletteOf = useMemo(() => paletteOfCell(target), [target]);
  const image = useMemo(() => paintPicture(view.layout, draft.art, paletteOf), [draft.art, paletteOf, view.layout]);
  const gameImage = useMemo(() => paintPicture(view.layout, game, paletteOf), [game, paletteOf, view.layout]);
  const previousImage = useMemo(
    () => (view.previous ? paintPicture(view.previous, draft.art, paletteOf) : null),
    [draft.art, paletteOf, view.previous],
  );
  const { art, commit } = draft;

  const drawn = useCallback(() => replacementOf(target.id, art, game), [art, game, target.id]);

  const save = useCallback(() => onSave(drawn()), [drawn, onSave]);

  const copyGameTile = useCallback(() => {
    const cell = tools.cell;
    if (cell && game.cells[cell]) commit({ ...art, cells: { ...art.cells, [cell]: game.cells[cell] } });
  }, [art, commit, game.cells, tools.cell]);

  const backToGameArt = useCallback(() => commit(game), [commit, game]);

  return {
    target, game, view, draft, tools, palette, clock, png, paletteOf, image, gameImage, previousImage, drawn, save, copyGameTile, backToGameArt,
  };
};

export { usePictureEditor };
