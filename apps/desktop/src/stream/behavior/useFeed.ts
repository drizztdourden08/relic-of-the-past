/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { INACTIVE_FRAME } from '@rotp/game-core';
import { useDialogStore } from '@app/stores/dialog-store';
import { connectFeed } from '../feed/connect-feed';
import { feedUrl } from '../feed/feed-url';
import { frameHub } from '../feed/frame-hub';
import { holdLine } from '../feed/hold-line';
import { takeBinary } from '../feed/take-binary';
import { takeText } from '../feed/take-text';
import { useStreamStore } from '../store/useStreamStore';
import { AWAY_AFTER_MS } from '../stream.constants';

const useFeed = (): void => {
  useEffect(() => {
    let awayTimer = 0;
    const goAway = (): void => {
      useStreamStore.getState().goAway();
      useDialogStore.getState()._setFrame(INACTIVE_FRAME);
      frameHub.clear();
      holdLine.clear();
    };
    const onLive = (live: boolean): void => {
      useStreamStore.getState().setLive(live);
      if (live) {
        window.clearTimeout(awayTimer);
        awayTimer = 0;
        return;
      }
      if (awayTimer === 0) awayTimer = window.setTimeout(goAway, AWAY_AFTER_MS);
    };
    const stop = connectFeed({ url: feedUrl(window.location), onText: takeText, onBinary: takeBinary, onLive });
    return () => {
      window.clearTimeout(awayTimer);
      stop();
    };
  }, []);
};

export { useFeed };
