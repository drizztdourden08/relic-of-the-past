/* @layer renderer-app @kind entry */
import { openFeed } from './open-feed.js';
import { readSoundPacket } from './read-sound-packet.js';

const state = { feed: null, player: null, sampleRate: 0, isPlaying: false };

const takePacket = (packet) => {
  const facts = readSoundPacket(packet);
  if (facts === null) return;
  const { sampleRate, sampleFrames, time } = facts;
  if (sampleRate !== state.sampleRate) {
    state.sampleRate = sampleRate;
    state.player = null;
    self.postMessage({ sampleRate });
    return;
  }
  if (state.isPlaying) state.player?.postMessage({ packet, sampleFrames, time }, [packet]);
};

self.onmessage = ({ data: { url, player, isPlaying, sound } }) => {
  if (url) state.feed = openFeed({ url, onSetup: (setup) => self.postMessage({ setup }), onPacket: takePacket });
  if (player) state.player = player;
  if (isPlaying !== undefined) state.isPlaying = isPlaying;
  if (sound) state.feed?.report(sound);
};
