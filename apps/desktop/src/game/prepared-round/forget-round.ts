/* @layer bridge-wasm @kind logic */
import { roundHolder } from './round-holder';

const forgetRound = (): void => {
  Object.assign(roundHolder, { before: null, state: null });
};

export { forgetRound };
