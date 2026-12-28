/* @layer shared-types @kind types */
import type { Result } from '@drizztdourden08/brock-core/result';

interface BxelInvokeContract {
  'bxel:open': (folder: string, fileName: string) => Promise<Result>;
  'bxel:stop': () => Promise<void>;
}

export type { BxelInvokeContract };
