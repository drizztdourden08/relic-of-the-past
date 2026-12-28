/* @layer renderer-stores @kind logic */
import type { ControlSettingsMemo } from './control-scheme-store.type';

const controlSettingsMemo: ControlSettingsMemo = { lastApplied: null, item: 0 };

export { controlSettingsMemo };
