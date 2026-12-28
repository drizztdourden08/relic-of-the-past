import { createPlayer } from './create-player.js';
import { openFeed } from './open-feed.js';
import { readSoundPacket } from './read-sound-packet.js';
import { TARGET_MS } from './sound-page.constants.js';

const button = document.querySelector('#play');

const state = { player: null, opening: null, targetMs: TARGET_MS.local };

const showState = (contextState) => {
  button.hidden = contextState === 'running';
};

const openPlayer = async (sampleRate, feed) => {
  const old = state.player;
  state.player = null;
  await old?.close();
  state.player = await createPlayer({ sampleRate, targetMs: state.targetMs, onReport: feed.report, onState: showState });
};

const takePacket = (packet, feed) => {
  const facts = readSoundPacket(packet);
  if (facts === null || state.opening !== null) return;
  if (state.player?.sampleRate === facts.sampleRate) {
    state.player.push(packet, facts.sampleFrames);
    return;
  }
  state.opening = openPlayer(facts.sampleRate, feed).finally(() => {
    state.opening = null;
  });
};

const feed = openFeed({
  onSetup: ({ fromNetwork, labels }) => {
    state.targetMs = fromNetwork ? TARGET_MS.network : TARGET_MS.local;
    button.textContent = labels.play;
  },
  onPacket: (packet) => takePacket(packet, feed),
});

button.addEventListener('click', () => void state.player?.resume());
