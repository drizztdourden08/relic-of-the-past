/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { armLightScene, createLiveWater, waterFeed } from '@rotp/game-core';
import { effectsRest } from '@app/game/picture-swap';
import { loadLightProject } from '@app/light-project';
import { LESS_MOTION_QUERY, STILL_TIME } from './useHdWater.constants';
import type { WaterFeedParams } from './useHdWater.type';
import { wantsHdWater } from './wants-hd-water';
import { waterRecord } from './water-record';
import { waterSceneNow } from './water-scene-now';

const useHdWaterFeed = ({ status, isWanted, canvasKey }: WaterFeedParams): void => {
  useEffect(() => {
    if (status !== 'running' || !isWanted) return;
    void loadLightProject();
    const live = createLiveWater(), stillness = window.matchMedia(LESS_MOTION_QUERY);
    let frame = 0, armed: 'off' | ReturnType<typeof waterRecord> = 'off';
    const arm = (isOn: boolean): void => {
      const wanted = isOn ? waterRecord() : 'off';
      if (armed === wanted) return;
      armed = wanted;
      armLightScene('water', wanted);
      if (!isOn) live.rest();
    };
    const follow = (time: number): void => {
      frame = requestAnimationFrame(follow);
      arm(wantsHdWater() && !effectsRest());
      waterFeed.scene = armed !== 'off' ? waterSceneNow(live, stillness.matches ? STILL_TIME : time) : null;
    };
    frame = requestAnimationFrame(follow);
    return () => {
      cancelAnimationFrame(frame);
      arm(false);
      waterFeed.scene = null;
    };
  }, [status, canvasKey, isWanted]);
};

export { useHdWaterFeed };
