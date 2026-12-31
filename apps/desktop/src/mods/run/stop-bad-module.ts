/* @layer renderer-app @kind logic */
import { runningMods } from './running-mods';
import { modHubId } from './mod-hub-id';
import { stopFor } from './stop-for';

const stopBadModule = (moduleId: string, text: string): void => {
  const modId = [...runningMods.keys()].find((id) => modHubId(id) === moduleId);
  if (modId !== undefined) stopFor(modId, { kind: 'fault', detail: text });
};

export { stopBadModule };
