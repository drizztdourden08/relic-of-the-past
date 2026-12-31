/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { keysOfAccess } from '@rotp/mods';
import type { ModAccess } from '@rotp/mods';
import type { QuestionFacts } from '../ModQuestion.type';

const plainText = (access: ModAccess): Text => {
  if (access.kind === 'game.rules') return msg('mods:touch.rules');
  return access.kind === 'net' ? msg('mods:touch.net', { hosts: access.hosts, why: access.why }) : msg('mods:touch.net-any', { why: access.why });
};

const touchText = (access: ModAccess, { about, text }: Pick<QuestionFacts, 'about' | 'text'>): Text => {
  const known = about !== undefined && about.granted.length > 0;
  const isNew = known && keysOfAccess(access).some((key) => !about.granted.includes(key));
  return isNew ? msg('mods:touch.new', { what: text(plainText(access)) }) : plainText(access);
};

export { touchText };
