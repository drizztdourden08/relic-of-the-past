/* @layer renderer-hud @kind types */
import type { CSSProperties } from 'react';
import type { HudFilesEffect, HudMenu, HudMenuPress, HudMenuLayoutInput, PlacedNode, Size } from '@rotp/hud';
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

interface FilesStep { effect: HudFilesEffect; isMove: boolean }

interface FilesEngine {
  placed: readonly PlacedNode[];
  focus: string | null;
  numbers: Record<string, number>;
  input: HudMenuLayoutInput;
  effectAt: (id: string) => HudFilesEffect | null;
  press: (on: HudMenuPress) => FilesStep | null;
}

interface FilesPointerInput extends Pick<FilesEngine, 'placed' | 'effectAt' | 'focus'> {
  files: HudMenu;
  scale: number;
  open: boolean;
  onNameKey: (key: string, presses: boolean) => void;
}

interface ScreenPoint { clientX: number; clientY: number }

interface NameKeys {
  onKey: (key: string, presses: boolean) => void;
  onPress: (on: HudMenuPress) => boolean;
  onTyped: (typed: string) => void;
}

interface NameInput {
  view: FilesView;
  engine: FilesEngine;
}

export type { FilesEngine, FilesEngineInput, FilesPointerInput, FilesSessionProps, FilesStep, NameInput, NameKeys, ScreenPoint };
