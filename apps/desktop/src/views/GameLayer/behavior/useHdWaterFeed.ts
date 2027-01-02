/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { armLightScene, createLiveWater, landBuilder, waterFeed } from '@rotp/game-core';
import { waterPartsNow } from '@app/game/picture-parts';
import { effectsRest } from '@app/game/picture-swap';
import { loadLightProject } from '@app/light-project';
import { LESS_MOTION_QUERY, STILL_TIME } from './useHdWater.constants';
import type { WaterFeedParams, WaterRecord } from './useHdWater.type';
import { wantsHdWater } from './wants-hd-water';
import { waterRecord } from './water-record';
import { waterSceneNow } from './water-scene-now';

const useHdWaterFeed = ({ status, isWanted, canvasKey }: WaterFeedParams): void => {
  useEffect(() => {
    if (status !== 'running' || !isWanted) return;
    void loadLightProject();
    const live = createLiveWater(landBuilder), stillness = window.matchMedia(LESS_MOTION_QUERY);
    let frame = 0, armed: WaterRecord = 'off';
    const arm = (record: WaterRecord): void => {
      if (armed === record) return;
      armed = record;
      armLightScene('water', record);
      if (record === 'off' && !effectsRest()) live.rest();
    };
    const follow = (time: number): void => {
      frame = requestAnimationFrame(follow);
      const parts = waterPartsNow();
      arm(wantsHdWater() && !effectsRest() ? waterRecord(parts, waterFeed.scene) : 'off');
      waterFeed.scene = armed === 'off' ? null : waterSceneNow(live, parts, stillness.matches ? STILL_TIME : time);
      waterFeed.exit = armed === 'off' ? null : live.exitGround();
    };
    frame = requestAnimationFrame(follow);
    return () => {
      cancelAnimationFrame(frame);
      arm('off');
      waterFeed.scene = null;
      waterFeed.exit = null;
    };
  }, [status, canvasKey, isWanted]);
};

export { useHdWaterFeed };
