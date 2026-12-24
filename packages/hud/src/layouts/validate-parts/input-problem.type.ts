/* @layer shared-hud @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';

interface KindRule { fits: (value: unknown) => boolean; expected: () => Message }

export type { KindRule };
