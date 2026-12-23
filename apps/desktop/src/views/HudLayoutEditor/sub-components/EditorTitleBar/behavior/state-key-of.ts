/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const stateKeyOf = (builtIn: boolean, dirty: boolean): MessageKey => {
  if (dirty) return 'hud-editor:titlebar.state.unsaved';
  return builtIn ? 'hud-editor:titlebar.state.built-in' : 'hud-editor:titlebar.state.saved';
};

export { stateKeyOf };
