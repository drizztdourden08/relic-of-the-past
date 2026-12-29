/* @layer bridge-wasm @kind logic */
import { roundHolder } from './round-holder';

const forgetRound = (): void => {
  roundHolder.before = null;
};

export { forgetRound };
