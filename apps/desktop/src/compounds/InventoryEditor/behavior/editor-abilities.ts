/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { ABILITY_MESSAGES } from '@app/compounds/PauseAbilitiesPanel';
import type { PauseAbilityId, PauseAbilityWords } from '@app/compounds/PauseAbilitiesPanel';
import { drawnWord } from './drawn-word';

const editorAbilities = (t: I18n['t']): PauseAbilityWords | undefined => {
  const ids = Object.keys(ABILITY_MESSAGES) as PauseAbilityId[];
  const words = ids.map((id): [PauseAbilityId, string] => [id, t(ABILITY_MESSAGES[id])]);
  if (words.every(([id, word]) => word === drawnWord(id))) return undefined;
  return Object.fromEntries(words) as PauseAbilityWords;
};

export { editorAbilities };
