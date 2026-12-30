/* @layer renderer-components @kind constants */
import type { NoticeKind } from '@drizztdourden08/brock-randomizer/archipelago';

const OWN_FIND_KINDS: ReadonlySet<NoticeKind> = new Set<NoticeKind>(['ownCheck', 'itemSent']);

export { OWN_FIND_KINDS };
