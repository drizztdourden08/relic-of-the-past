/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { applyNotchMode } from '@drizztdourden08/brock-react';
import { getInputManager } from '@app/game';
import { isAutoFlood } from '@app/launch-flags/is-auto-flood';
import { useNewGameOffer } from './useNewGameOffer';
import { useTogetherChoice } from './useTogetherChoice';

const useAppMainEffects = (params: { isGameRunning: boolean; screenOpen: boolean; openNavWidget: () => void }) => {
  const { isGameRunning, screenOpen, openNavWidget } = params;
  useTogetherChoice();
  useNewGameOffer();

  useEffect(() => { applyNotchMode(true); }, []);

  useEffect(() => {
    if (isAutoFlood()) openNavWidget();
  }, []);

  useEffect(() => {
    getInputManager().setInputSuppressed(!(isGameRunning && !screenOpen));
  }, [isGameRunning, screenOpen]);
};

export { useAppMainEffects };
