/* @layer renderer-hooks @kind logic */
import { useEffect, useState } from 'react';
import { itemAt } from '@app/checked-access';
import { GAME_FRAME_MS } from '../SpriteStudio.constants';

type ClockSpeed = 'game' | 'half';

type ClockFrame = { pose: { id: string }; frames: number };

type PoseClockParams = { frames: readonly ClockFrame[]; poseId: string | undefined; onPose: (poseId: string) => void };

const usePoseClock = ({ frames, poseId, onPose }: PoseClockParams) => {
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<ClockSpeed>('game');

  useEffect(() => {
    if (!playing || frames.length < 2) return undefined;
    const at = Math.max(0, frames.findIndex((frame) => frame.pose.id === poseId));
    const wait = itemAt(frames, at).frames * GAME_FRAME_MS * (speed === 'half' ? 2 : 1);
    const timer = window.setTimeout(() => onPose(itemAt(frames, (at + 1) % frames.length).pose.id), wait);
    return () => window.clearTimeout(timer);
  }, [frames, onPose, playing, poseId, speed]);

  return { playing, setPlaying, speed, setSpeed };
};

export { usePoseClock };
