/* @layer renderer-appshell @kind logic */
import { RENDER_SETTLE_MS } from './auto-launch.constants';

const settleRender = (): Promise<void> => new Promise((resolve) => { setTimeout(resolve, RENDER_SETTLE_MS); });

export { settleRender };
