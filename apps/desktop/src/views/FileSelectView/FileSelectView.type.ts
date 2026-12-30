/* @layer renderer-hud @kind types */
import type { CSSProperties } from 'react';
import type { HudFilesEffect, HudMenu, HudMenuLayoutInput, PlacedNode, Size } from '@rotp/hud';
import type { FilesView } from '@app/file-select';
import type { HudDrawing } from '../HudLayoutView/HudLayoutView.type';

interface FilesSessionProps {
  files: HudMenu;
  view: FilesView;
  open: boolean;
  fade: CSSProperties;
  glyphPack?: string;
}

interface FilesEngineInput {
  files: HudMenu;
  view: FilesView;
  size: Size;
  ctx: HudDrawing['ctx'];
}

interface FilesEngine {
  placed: readonly PlacedNode[];
  focus: string | null;
  numbers: Record<string, number>;
  input: HudMenuLayoutInput;
  effectAt: (id: string) => HudFilesEffect | null;
}

interface FilesPointerInput extends Pick<FilesEngine, 'placed' | 'effectAt' | 'focus'> {
  files: HudMenu;
  scale: number;
  open: boolean;
}

export type { FilesEngine, FilesEngineInput, FilesPointerInput, FilesSessionProps };
