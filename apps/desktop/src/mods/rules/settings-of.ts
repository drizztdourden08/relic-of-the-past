/* @layer renderer-app @kind logic */
import type { RuleSettings } from '@rotp/mod-rules';
import { useModsStore } from '@app/stores/mods-store';

const settingsOf = (modId: string): RuleSettings => useModsStore.getState().values[modId] ?? {};

export { settingsOf };
