/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { DropdownMenu } from '@drizztdourden08/tessera/composites';
import type { MenuTrigger } from '@drizztdourden08/tessera/composites';
import { useLanguageItems } from './behavior/useLanguageItems';
import type { LanguageMenuProps } from './LanguageMenu.type';

const LanguageMenu = (props: LanguageMenuProps) => {
  const t = useT();
  const groups = useLanguageItems(props);
  const trigger = useMemo<MenuTrigger>(
    () => ({ label: t('language-names:page.languages'), icon: 'languages' }),
    [t],
  );

  return <DropdownMenu trigger={trigger} groups={groups} align="end" />;
};

export { LanguageMenu };
