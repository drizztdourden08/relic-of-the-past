/* @layer renderer-hooks @kind logic */
import { useMemo, useState } from 'react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { DEFAULT_ZOOM, SHEET_ZOOM } from '../SpriteStudio.constants';
import { poseLayout } from './pose-layout';
import { sheetLayout } from './sheet-layout';
import type { PictureMode, UnderMode } from './studio-art.type';
import { timelineFrames } from './timeline-frames';

const useEditorView = (target: SpriteTargetRecord) => {
  const [poseId, setPoseId] = useState<string | null>(null);
  const [animationId, setAnimationId] = useState<string | null>(null);
  const [mode, setMode] = useState<PictureMode>('picture');
  const [under, setUnder] = useState<UnderMode>('none');
  const [zoom, setZoom] = useState<number | null>(null);
  const frames = useMemo(() => timelineFrames(target, animationId), [animationId, target]);
  const poseIndex = Math.max(0, target.poses.findIndex((candidate) => candidate.id === poseId));
  const pose = target.poses[poseIndex];
  const sheet = mode === 'sheet' || !pose;
  const layout = useMemo(() => (sheet ? sheetLayout(target) : poseLayout(target, pose)), [pose, sheet, target]);
  const previous = useMemo(() => {
    const before = target.poses[poseIndex - 1];
    return before && !sheet ? poseLayout(target, before) : null;
  }, [poseIndex, sheet, target]);

  return {
    pose,
    poseIndex,
    setPoseId,
    animationId,
    setAnimationId,
    frames,
    mode,
    setMode,
    under,
    setUnder,
    zoom: zoom ?? (sheet ? SHEET_ZOOM : DEFAULT_ZOOM),
    setZoom,
    sheet,
    layout,
    previous,
  };
};

export { useEditorView };
