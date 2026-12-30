/* @layer bridge-wasm @kind logic */
import type { FallFoot } from '../../water-ground';
import { JET_HALF } from './froth.constants';

const halfOf = ({ left, right, isJet }: FallFoot): number => (isJet ? JET_HALF : (right - left) / 2);

export { halfOf };
