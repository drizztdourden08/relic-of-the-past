/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { nav } from '@drizztdourden08/brock-react';
import { activeRace } from '@app/game/race/active-race';
import { PLAY_TOGETHER_SCREEN } from '@app/views/PlayTogether';
import type {} from './useTogetherChoice.type';

const useTogetherChoice = (): void => {
  useEffect(() => {
    const open = (): void => { window.setTimeout(() => nav.open(PLAY_TOGETHER_SCREEN)); };
    window.__onPlayTogether = open;
    window.__mayAskHowToPlay = () => activeRace() === undefined;
    return () => {
      if (window.__onPlayTogether !== open) return;
      window.__onPlayTogether = null;
      window.__mayAskHowToPlay = null;
    };
  }, []);
};

export { useTogetherChoice };
