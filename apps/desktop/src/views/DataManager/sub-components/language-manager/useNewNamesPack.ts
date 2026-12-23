/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { MAX_TITLE_GLYPHS, languageOfCode, slugPackId } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { addNamesPack, packErrorText } from '@app/storage/names-packs-store';
import { FIRST_LANGUAGE, FIRST_VERSION } from './language-manager.constants';

const useNewNamesPack = (onCreated: (id: string) => void) => {
  const t = useT();
  const textOf = useText();
  const [createError, setCreateError] = useState<string | null>(null);

  const keep = useCallback(async (pack: Omit<NamePack, 'id'>): Promise<void> => {
    setCreateError(null);
    try {
      const title = pack.title.slice(0, MAX_TITLE_GLYPHS);
      onCreated(await addNamesPack({ ...pack, title, id: slugPackId(title) }));
    } catch (err) {
      setCreateError(textOf(packErrorText(err)));
    }
  }, [onCreated, textOf]);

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
