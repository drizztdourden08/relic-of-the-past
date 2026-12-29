/* @layer renderer-hooks @kind hook */
import type { KeyboardEvent } from 'react';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { ARROWS, TOOL_KEYS } from '../LightStudio.constants';
import type { StudioModel } from './light-studio.type';
import { studioCommands } from './studio-commands';

const COARSE = 8;

const withControl = (key: string, isShifted: boolean, model: StudioModel, save: () => void): (() => void) | undefined => {
  const { undo, redo } = useLightStudioStore.getState();
  if (key === 'z') return isShifted ? redo : undo;
  if (key === 'y') return redo;
  if (key === 's') return save;
  if (key === 'd') return () => studioCommands.copy(model);
  return undefined;
};

const plain = (event: KeyboardEvent, model: StudioModel): (() => void) | undefined => {
  const stage = useLightStageStore.getState();
  const arrow = ARROWS[event.key];
  if (arrow) return () => studioCommands.nudge(model, arrow, event.shiftKey ? COARSE : 1);
  const tool = TOOL_KEYS[event.key];
  if (tool) return () => stage.setTool(tool);
  const other: Readonly<Record<string, () => void>> = {
    Delete: () => studioCommands.remove(model),
    Backspace: () => studioCommands.remove(model),
    Escape: () => (stage.placing ? stage.setPlacing(null) : stage.select(null)),
    m: () => studioCommands.mirror(model),
    g: stage.toggleGrid,
    h: () => stage.setPicture(stage.picture === 'height' ? 'light' : 'height'),
    b: () => stage.setPicture(stage.picture === 'plain' ? 'light' : 'plain'),
    '+': () => studioCommands.raise(model, 1),
    '-': () => studioCommands.raise(model, -1),
    0: () => stage.setView({ left: 0, top: 0, zoom: 0 }),
  };
  return other[event.key];
};

const useStudioKeys = (model: StudioModel, save: () => void) => ({
  onKeyDown: (event: KeyboardEvent<HTMLElement>): void => {
    const act = event.ctrlKey || event.metaKey ? withControl(event.key.toLowerCase(), event.shiftKey, model, save) : plain(event, model);
    if (!act) return;
    event.preventDefault();
    event.stopPropagation();
    act();
  },
  onKeyUp: (): void => useLightStudioStore.getState().endStep(),
});

export { useStudioKeys };
