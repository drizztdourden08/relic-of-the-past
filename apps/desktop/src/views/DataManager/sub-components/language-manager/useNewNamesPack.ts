/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { languageOfCode, pickFreePackId } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { writeNamesPack } from '@app/storage/names-packs-store';
import { platformFiles } from '@app/storage/platform-files';
import { FIRST_LANGUAGE, FIRST_VERSION } from './language-manager.constants';

const useNewNamesPack = (onCreated: (id: string) => void) => {
  const t = useT();
  const [createError, setCreateError] = useState<string | null>(null);

  const keep = useCallback(async (pack: Omit<NamePack, 'id'>): Promise<void> => {
    setCreateError(null);
    try {
      const id = await pickFreePackId(platformFiles(), pack.title);
      await writeNamesPack({ ...pack, id });
      onCreated(id);
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : String(err));
    }
  }, [onCreated]);

  const createPack = useCallback(() => {
    void keep({
      format: 1, title: t('language-names:page.new-title'), author: '', version: FIRST_VERSION, description: '',
      languages: [languageOfCode(FIRST_LANGUAGE)], declares: [], values: { [FIRST_LANGUAGE]: {} },
    });
  }, [keep, t]);

  const copyPack = useCallback((pack: NamePack) => {
    void keep({ ...pack, title: t('language-names:page.copy-title', { name: pack.title }) });
  }, [keep, t]);

  return { createPack, copyPack, createError };
};

export { useNewNamesPack };
