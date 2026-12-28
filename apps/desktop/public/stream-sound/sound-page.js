/* @layer renderer-app @kind entry */
import { createPlayer } from './create-player.js';
import { feedUrl } from './feed-url.js';
import { FEED_WORKER_PATH, TARGET_MS } from './sound-page.constants.js';

const button = document.querySelector('#play');

const worker = new Worker(FEED_WORKER_PATH, { type: 'module' });

const state = { player: null, targetMs: TARGET_MS.local, opening: Promise.resolve() };

const showState = (contextState) => {
  const isPlaying = contextState === 'running';
  button.hidden = isPlaying;
  worker.postMessage({ isPlaying });
};

const openPlayer = async (sampleRate) => {
  const old = state.player;
  state.player = null;
  await old?.close();
  const player = await createPlayer({
    sampleRate,
    targetMs: state.targetMs,
    onReport: (sound) => worker.postMessage({ sound }),
    onState: showState,
  });
  state.player = player;
  worker.postMessage({ player: player.port }, [player.port]);
  showState(player.context.state);
};

worker.onmessage = ({ data: { setup, sampleRate } }) => {
  if (setup) {
    state.targetMs = setup.fromNetwork ? TARGET_MS.network : TARGET_MS.local;
    button.textContent = setup.labels.play;
  }
  if (sampleRate) state.opening = state.opening.then(() => openPlayer(sampleRate));
};

worker.postMessage({ url: feedUrl(window.location) });

button.addEventListener('click', () => void state.player?.resume());
