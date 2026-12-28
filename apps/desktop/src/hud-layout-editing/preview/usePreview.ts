/* @layer renderer-components @kind hook */
import { useMemo, useState } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { OWN_CONTROLLER } from '../sample-pads';
import type { PreviewController } from '../sample-pads';
import { FREE_SHAPE, MAX_PREVIEW_WIDTH, MIN_PREVIEW_WIDTH, NO_VALUES, PREVIEW_SHAPES, SNES_LINES } from './preview.constants';
import { previewStatesOf } from './preview-states-of';
import type { EditorPreview, PreviewStateId } from './preview.type';

const clampWidth = (width: number): number =>
  Math.min(MAX_PREVIEW_WIDTH, Math.max(MIN_PREVIEW_WIDTH, Math.round(width)));

const usePreview = (): EditorPreview => {
  const hud = useGameUIStore((s) => s.hud);
  const gameArmor = useGameUIStore((s) => s.equipment.armor);
  const items = useGameUIStore((s) => s.inventory.items);
  const [shapeId, setShapeId] = useState(PREVIEW_SHAPES[0]?.id ?? FREE_SHAPE);
  const [freeWidth, setFreeWidth] = useState(MIN_PREVIEW_WIDTH);
  const [picked, setPicked] = useState<PreviewStateId | null>(null);
  const [mail, setMail] = useState<number | null>(null);
  const [extraArmorPct, setExtraArmorPct] = useState(0);
  const [values, setValues] = useState(NO_VALUES);
  const [controller, setController] = useState<PreviewController>(OWN_CONTROLLER);

  const width = PREVIEW_SHAPES.find((shape) => shape.id === shapeId)?.view.w ?? freeWidth;
  const view = useMemo(() => ({ w: width, h: SNES_LINES }), [width]);

  const { states, current } = useMemo(() => previewStatesOf(hud, items, picked), [hud, items, picked]);
  const isLive = current.id === 'game';

  const setState = (id: PreviewStateId): void => {
    setPicked(id);
    setValues(NO_VALUES);
  };

  const setShape = (id: string): void => {
    if (id === FREE_SHAPE) setFreeWidth(width);
    setShapeId(id);
  };

  const setWidth = (next: number): void => {
    setFreeWidth(clampWidth(next));
    setShapeId(FREE_SHAPE);
  };

  return {
    shapeId, view, setShape, setWidth,
    stateId: current.id, states, setState, sample: current.sample, isLive, values, setValues,
    mail: mail ?? (isLive ? gameArmor : 0), setMail, extraArmorPct, setExtraArmorPct,
    controller, setController,
  };
};

export { usePreview };
