/* @layer bridge-wasm @kind logic */
import { useRunStore } from '../../stores/run-store';
import type { RunRefusalKind } from '../../stores/run-store';

const refuseRunAction = (kind: RunRefusalKind): void => {
  useRunStore.setState({ refusal: { kind, at: Date.now() } });
};

export { refuseRunAction };
