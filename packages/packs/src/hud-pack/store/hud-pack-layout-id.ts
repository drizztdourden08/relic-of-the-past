/* @layer shared-storage @kind logic */
import { LAYOUT_ID_PREFIX } from './hud-pack-store.constants';

const hudPackLayoutId = (packId: string): string => `${LAYOUT_ID_PREFIX}${packId}`;

export { hudPackLayoutId };
