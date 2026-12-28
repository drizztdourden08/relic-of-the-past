/* @layer renderer-lib @kind hook */
import { useCallback } from 'react';
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';

const useLanguageUsers = () => {
  const t = useT();
  const profiles = useProfilesStore((s) => s.profiles);

  const usersOf = useCallback(
    (setId: string): string[] => profiles.filter(({ language }) => language === setId).map(({ name }) => name),
    [profiles],
  );
  const tellFallback = useCallback((names: readonly string[]): void => {
    if (names.length === 0) return;
    toast({
      message: t('data-manager:language-manager.fallback-done', { names, fallback: t('data-manager:language.us') }),
      variant: 'warning',
      duration: 0,
    });
  }, [t]);

  return { usersOf, tellFallback };
};

export { useLanguageUsers };
