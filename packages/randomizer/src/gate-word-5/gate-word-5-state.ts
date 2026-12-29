/* @layer bridge-wasm @kind logic */
import { DEFAULT_STORY_WORD } from '../world/story-gates/story-gate-word';

const gateWord5State = {
  capacityHalf: 0,
  storyHalf: DEFAULT_STORY_WORD,
  onlineBits: 0,
  quietBits: 0,
  sharedBit: 0,
};

export { gateWord5State };
