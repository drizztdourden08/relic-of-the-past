/* @layer renderer-components @kind logic */
import { levelCells, screenOf, TILE } from '@app/light-editing';
import type { LevelValue } from '@rotp/game-core';
import type { MarkSheet } from './draw-marks.type';
import type { StageInk } from './light-studio.type';
import { LABEL_ZOOM } from '../LightStudio.constants';

const levelAlpha = (level: LevelValue): number => (typeof level === 'number' ? 0.2 + Math.min(0.35, Math.abs(level) / 120) : 0.35);

const levelColor = (level: LevelValue, ink: StageInk): string => {
  if (level === 'sky') return ink.quiet;
  if (level === null) return ink.warning;
  return level < 0 ? ink.quiet : ink.accent;
};

const drawGroundMarks = ({ ctx, model, stage, ink, box, spot }: MarkSheet): void => {
  const { shot, project } = model;
  const { cols } = shot.pixels;
  const canLabel = stage.view.zoom >= LABEL_ZOOM;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [cell, level] of levelCells(screenOf(project, shot.area).levels, cols)) {
    const x = (cell % cols) * TILE, y = Math.floor(cell / cols) * TILE;
    ctx.globalAlpha = levelAlpha(level);
    ctx.fillStyle = levelColor(level, ink);
    ctx.fillRect(...box({ x, y, width: TILE, height: TILE }));
    if (!canLabel || typeof level !== 'number' || (cell % 2) + (Math.floor(cell / cols) % 2) !== 0) continue;
    const at = spot({ x: x + TILE, y: y + TILE });
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = ink.text;
    ctx.fillText(String(level), at.x, at.y);
  }
  ctx.globalAlpha = 1;
};

export { drawGroundMarks };
