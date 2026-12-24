/* @layer renderer-components @kind logic */
import { namesUsedBy } from '../layout-screens';
import type { HudLayout } from '@rotp/hud';

const wouldLoop = (parts: HudLayout['parts'], host: string | null, name: string): boolean =>
  host !== null && (name === host || namesUsedBy(parts?.[name], parts).parts.has(host));

export { wouldLoop };
