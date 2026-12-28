/* @layer renderer-hooks @kind logic */
import { useCallback, useState } from 'react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PixelCanvasPhase, PixelCanvasPoint } from '@app/compounds/PixelCanvas/PixelCanvas.type';
import { FIRST_COLOR } from '../SpriteStudio.constants';
import { applyTool } from './apply-tool';
import { colorSpan } from './color-span';
import { hitPicture } from './hit-picture';
import { paletteOfCell } from './palette-of-cell';
import type { PictureLayout, StudioArt, StudioTool } from './studio-art.type';

type ToolDraft = { art: StudioArt; commit: (art: StudioArt) => void; amend: (art: StudioArt) => void };

type PictureToolsParams = { target: SpriteTargetRecord; layout: PictureLayout; draft: ToolDraft };

const usePictureTools = ({ target, layout, draft }: PictureToolsParams) => {
  const [tool, setTool] = useState<StudioTool>('pencil');
  const [color, setColor] = useState(FIRST_COLOR);
  const [cell, setCell] = useState<string | null>(null);
  const { art, commit, amend } = draft;

  const onStroke = useCallback((point: PixelCanvasPoint, phase: PixelCanvasPhase) => {
    const hit = phase === 'end' ? null : hitPicture(layout, art, point);
    if (!hit) return;
    const fresh = phase === 'start';
    if (fresh) setCell(hit.cell);
    const span = colorSpan(target, paletteOfCell(target)(hit.cell));
    if (tool === 'pencil' && (color < span.first || color >= span.first + span.count)) return;
    const result = applyTool({ tool, layout, art, point, hit, color, fresh });
    if (result.color) setColor(result.color);
    if (result.art) (fresh ? commit : amend)(result.art);
  }, [amend, art, color, commit, layout, target, tool]);

  return { tool, setTool, color, setColor, cell: cell ?? target.cells[0]?.id ?? null, setCell, onStroke };
};

export { usePictureTools };
