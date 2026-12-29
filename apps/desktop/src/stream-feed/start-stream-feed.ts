/* @layer renderer-lib @kind logic */
import type { Demand, SliceKind } from '@rotp/stream-views';
import { itemBook } from './books/item-book';
import { noticeBook } from './books/notice-book';
import { createFrameTap } from './frame-tap/create-frame-tap';
import { raceAllowsSlice } from './race-allows-slice';
import { createSliceSender } from './send/create-slice-sender';
import { createSoundFeed } from './sound';
import { sliceSources } from './sources/slice-sources';
import { NO_DEMAND, SLICE_KINDS } from './stream-feed.constants';
import type { SoundSettings, Stop, StreamFeedDeps, StreamFeedRun } from './stream-feed.type';

const startStreamFeed = ({ port, sound }: StreamFeedDeps): StreamFeedRun => {
  const sender = createSliceSender(port);
  const frames = createFrameTap(port);
  const soundFeed = createSoundFeed({
    post: (packet) => port.postMessage(packet),
    handOver: (soundPort) => port.postMessage({ sound: true }, [soundPort]),
  });
  const stopBooks = [itemBook, noticeBook].map((book) => book.watch(() => undefined));
  const live = new Map<SliceKind, Stop>();
  const state: { demand: Demand; sound: SoundSettings } = { demand: NO_DEMAND, sound };
  const open = <K extends SliceKind>(kind: K): void => {
    const source = sliceSources[kind];
    sender.send(kind, source.getState());
    live.set(kind, source.subscribe((slice) => sender.send(kind, slice)));
  };
  const close = (kind: SliceKind): void => {
    live.get(kind)?.();
    live.delete(kind);
    sender.forget(kind);
  };
  const applySound = (): void => soundFeed.apply({
    wanted: state.demand.sound && state.sound.sound === 'stream',
    keepLocal: state.sound.keepLocalSound,
  });
  const follow = (demand: Demand): void => {
    state.demand = demand;
    const wanted = new Set(demand.kinds.filter(raceAllowsSlice));
    SLICE_KINDS.forEach((kind) => {
      if (wanted.has(kind) === live.has(kind)) return;
      if (wanted.has(kind)) open(kind);
      else close(kind);
    });
    frames.watch(demand);
    applySound();
  };
  return {
    follow,
    setSound: (settings) => {
      state.sound = settings;
      applySound();
    },
    stop: () => {
      follow(NO_DEMAND);
      soundFeed.stop();
      stopBooks.forEach((stop) => stop());
    },
  };
};

export { startStreamFeed };
