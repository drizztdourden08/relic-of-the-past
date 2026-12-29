/* @layer renderer-lib @kind types */
import type { ResolvedControl } from '@drizztdourden08/brock-input';

interface ProfilePad {
  controls: readonly ResolvedControl[];
  order?: readonly string[];
}

export type { ProfilePad };
