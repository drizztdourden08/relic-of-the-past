/* @layer renderer-hooks @kind logic */
import { useCallback, useState } from 'react';
import { getPlatform } from '@drizztdourden08/brock-react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { COLOR_SOURCES } from '../SpriteStudio.constants';
import { colorSpan } from './color-span';
import { decodePng } from './decode-png';
import { paletteOfCell } from './palette-of-cell';
import { pictureColors } from './picture-colors';
import type { StudioArt } from './studio-art.type';

type PaletteEditParams = {
  target: SpriteTargetRecord;
  art: StudioArt;
  game: StudioArt;
  cell: string | null;
  commit: (art: StudioArt) => void;
};

const usePaletteEdit = ({ target, art, game, cell, commit }: PaletteEditParams) => {
  const [chosen, setChosen] = useState<string | null>(null);
  const [source, setSource] = useState<(typeof COLOR_SOURCES)[number]>('pack');
  const paletteId = chosen ?? paletteOfCell(target)(cell ?? '');
  const span = colorSpan(target, paletteId);
  const row = art.rows[paletteId] ?? [];

  const setRow = useCallback((colors: readonly string[], from: number) => {
    const next = row.map((color, index) => colors[index - from] ?? color);
    commit({ ...art, rows: { ...art.rows, [paletteId]: next } });
  }, [art, commit, paletteId, row]);

  const setHex = useCallback((index: number, hex: string) => setRow([hex], index), [setRow]);

  const takeFromPicture = useCallback(async () => {
    const picked = await getPlatform().filePicker.pickFile({ extensions: ['png'] });
    const image = picked ? await decodePng(picked.bytes) : null;
    if (image) setRow(pictureColors(image, span.count), span.first);
  }, [setRow, span.count, span.first]);

  return { paletteId, setPaletteId: setChosen, source, setSource, span, row, gameRow: game.rows[paletteId] ?? [], setHex, takeFromPicture };
};

export { usePaletteEdit };
