/* @layer renderer-hud @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { PauseAbilityId, PauseAbilityWords } from '../../../compounds/PauseAbilitiesPanel';
import { ABILITY_MESSAGES } from '../../../compounds/PauseAbilitiesPanel';
import type { LocalizedNames } from '../PauseMenuView.type';
import { sameWord } from './same-word';

const abilityWords = (ability: LocalizedNames['ability'], t: I18n['t']): PauseAbilityWords | undefined => {
  const ids = Object.keys(ABILITY_MESSAGES) as PauseAbilityId[];
  const words = ids.map((id): [PauseAbilityId, string] => {
    const typed = ability(id).replace(/\s+/g, ' ').trim();
    return [id, typed && !sameWord(typed, id) ? typed : t(ABILITY_MESSAGES[id])];
  });
  if (words.every(([id, word]) => sameWord(word, id))) return undefined;
  return Object.fromEntries(words) as PauseAbilityWords;
};

export { abilityWords };
