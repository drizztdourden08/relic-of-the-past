/* @layer renderer-components @kind hook */
import { useT } from '@drizztdourden08/brock-react';
import { deleteSet } from '@app/language-editor';
import { useLanguageUsers } from '@app/hooks/useLanguageUsers';
import { usePackRemoval } from '../pack-removal/usePackRemoval';
import { setLabel } from '../set-label';
import type { LanguageDeleteParams } from './language-manager.type';

const useLanguageDelete = ({ languages, ...params }: LanguageDeleteParams) => {
  const t = useT();
  const { usersOf, tellFallback } = useLanguageUsers();

  const promptFor = (code: string) => {
    const set = languages.find(({ id }) => id === code);
    const names = usersOf(code);
    const question = t('data-manager:language-manager.delete-message', { name: set ? setLabel(set, t) : code });
    const users = names.length === 0
      ? ''
      : ` ${t('data-manager:language-manager.delete-in-use', { names, fallback: t('data-manager:language.us') })}`;
    return { title: t('data-manager:language-manager.delete-title'), message: `${question}${users}` };
  };
  const deleteItem = async (code: string): Promise<void> => {
    const players = usersOf(code);
    await deleteSet(code);
    tellFallback(players);
  };
  return usePackRemoval({ ...params, promptFor, deleteItem });
};

export { useLanguageDelete };
