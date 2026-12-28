/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { MenuGroup, MenuItem } from '@drizztdourden08/tessera/composites';
import type { PackLanguage } from '@rotp/languages';
import { withLanguage } from '../../../behavior/with-language';
import { withoutLanguage } from '../../../behavior/without-language';
import type { LanguageMenuProps } from '../LanguageMenu.type';
import { knownChoices } from './known-choices';
import { ownChoices } from './own-choices';

const useLanguageItems = ({ pack, sets, onChange, onNew }: LanguageMenuProps): MenuGroup[] => {
  const t = useT();

  return useMemo(() => {
    const addItem = (language: PackLanguage): MenuItem => ({
      id: `add-${language.key}`, label: language.label, onSelect: () => onChange((from) => withLanguage(from, language)),
    });
    const removeItem = ({ key, label }: PackLanguage): MenuItem => ({
      id: `remove-${key}`, label, kind: 'confirm', tone: 'danger',
      confirm: t('language-names:page.language.remove-confirm'),
      onSelect: () => onChange((from) => withoutLanguage(from, key)),
    });
    const taken = new Set(pack.languages.map(({ key }) => key));
    const known = knownChoices(taken).map(addItem);
    const own = ownChoices(taken, sets).map(addItem);
    const add: MenuItem[] = [
      { id: 'known', label: t('language-names:page.language.add'), icon: 'plus', children: known, disabled: known.length === 0 },
      { id: 'own', label: t('language-names:page.language.add-own'), icon: 'globe', children: own, disabled: own.length === 0 },
      { id: 'new', label: t('language-names:page.language.new'), icon: 'plus', onSelect: onNew },
    ];
    const groups: MenuGroup[] = [{ id: 'add', items: add }];
    if (pack.languages.length < 2) return groups;
    return [...groups, {
      id: 'remove',
      items: [{ id: 'drop', label: t('language-names:page.language.remove'), icon: 'trash-2', children: pack.languages.map(removeItem) }],
    }];
  }, [t, pack, sets, onChange, onNew]);
};

export { useLanguageItems };
