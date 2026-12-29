/* @layer renderer-hooks @kind hook */
import { useRef } from 'react';
import type { DragEvent, PointerEvent, WheelEvent } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { ZOOM_MAX, ZOOM_MIN, ZOOM_RATE } from '../LightStudio.constants';
import { changeMood } from './change-mood';
import { moveDrag } from './move-drag';
import { selectHands } from './select-hands';
import { stageHands } from './stage-hands';
import type { StageScreen } from './stage-screen.type';
import type { StageDrag, StagePress } from './stage-tool.type';
import { stageView } from './stage-view';
import { sunDial } from './sun-dial';

const useStagePointer = ({ boxRef, hoverRef, draftRef, modelRef }: StageScreen) => {
  const t = useT();
  const dragRef = useRef<StageDrag | null>(null);
  const { change, endStep } = useLightStudioStore.getState();

  const pressOf = (event: { clientX: number; clientY: number; shiftKey: boolean }): StagePress => {
    const rect = boxRef.current?.getBoundingClientRect();
    const px = { x: event.clientX - (rect?.left ?? 0), y: event.clientY - (rect?.top ?? 0) };
    const stage = useLightStageStore.getState();
    return {
      stage, px, at: stageView.toArea(stage.view, px), isAdding: event.shiftKey, change, drag: dragRef.current,
      model: { ...modelRef.current, project: useLightStudioStore.getState().project ?? modelRef.current.project },
      names: { object: t('light-studio:object.newName') },
    };
  };

  const turnSun = ({ model, px }: StagePress): void => {
    const { mood, project } = model;
    if (!mood) return;
    const read = sunDial.read({ width: boxRef.current?.clientWidth ?? 0 }, px);
    change(changeMood(project, mood.id, (known) => ({ ...known, sun: { ...known.sun, ...read } })), 'sun');
  };

  const keep = (drag: StageDrag | null): void => {
    dragRef.current = drag;
    draftRef.current = drag?.kind === 'draft' ? drag.rect : null;
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>): void => {
    const press = pressOf(event);
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus();
    if (event.button !== 0) {
      keep({ kind: 'pan', last: press.px });
      return;
    }
    if (press.stage.picture === 'light' && sunDial.holds({ width: boxRef.current?.clientWidth ?? 0 }, press.px)) {
      keep({ kind: 'sun' });
      turnSun(press);
      return;
    }
    keep(stageHands[press.stage.tool].down(press));
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>): void => {
    const press = pressOf(event);
    const { stage, px, drag } = press;
    hoverRef.current = press.at;
    if (!drag) return;
    if (drag.kind === 'pan') {
      const { view } = stage;
      stage.setView({ ...view, left: view.left - (px.x - drag.last.x) / view.zoom, top: view.top - (px.y - drag.last.y) / view.zoom });
      keep({ kind: 'pan', last: px });
    } else if (drag.kind === 'sun') turnSun(press);
    else if (drag.kind === 'draft' || drag.kind === 'paint') keep(stageHands[stage.tool].move?.(press) ?? drag);
    else moveDrag(press, drag);
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>): void => {
    const press = pressOf(event);
    stageHands[press.stage.tool].up?.(press);
    keep(null);
    endStep();
  };

  const onWheel = (event: WheelEvent<HTMLElement>): void => {
    const { stage, px } = pressOf(event);
    const zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, stage.view.zoom * ZOOM_RATE ** -event.deltaY));
    stage.setView(stageView.zoomAt(stage.view, px, zoom));
  };

  const onDrop = (event: DragEvent<HTMLElement>): void => {
    event.preventDefault();
    const object = event.dataTransfer.getData('text/plain');
    const press = pressOf(event);
    if (press.model.project.objects.some(({ id }) => id === object)) selectHands.down({ ...press, stage: { ...press.stage, placing: object } });
  };

  return {
    onPointerDown, onPointerMove, onPointerUp, onWheel, onDrop,
    onPointerLeave: () => { hoverRef.current = null; },
    onDragOver: (event: DragEvent<HTMLElement>) => event.preventDefault(),
    onContextMenu: (event: { preventDefault: () => void }) => event.preventDefault(),
  };
};

export { useStagePointer };
