/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { toast, useProfilesStore, useSettings, useText } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ModQuestion } from '@app/mods/install/mod-question.type';
import { modQuestions } from '@app/mods/install/mod-questions';
import { sayYes } from '@app/mods/install/say-yes';
import { useModQuestions } from '@app/mods/install/useModQuestions';
import { reasonText } from '@app/mods/text/reason-text';
import type { AppSettings } from '@app/settings.type';
import { useModsStore } from '@app/stores/mods-store';
import { shownQuestion } from './shown-question';

const useModQuestion = () => {
  const question = useModQuestions(({ waiting }) => waiting[0]);
  const on = useProfilesStore((state) => state.active?.mods);
  const state = useModsStore();
  const text = useText();
  const { spriteReplacement: spritesShown } = useSettings<AppSettings>().settings;
  const [busy, setBusy] = useState(false);
  const [agreedTo, setAgreedTo] = useState<ModQuestion | null>(null);
  const agree = useCallback((next: boolean) => setAgreedTo(next && question !== undefined ? question : null), [question]);

  const shown = useMemo(
    () => (question === undefined ? null : shownQuestion({ question, about: state.about[question.mod.id], state, on: on ?? [], spritesShown, text })),
    [question, state, on, spritesShown, text],
  );

  const yes = useCallback(() => {
    if (question === undefined) return;
    setBusy(true);
    sayYes(question)
      .catch((error: unknown) => { toast(msg('mods:install-failed', { name: question.mod.manifest.name, reason: text(reasonText(error)) }), { variant: 'danger' }); })
      .finally(() => {
        setBusy(false);
        modQuestions.next();
      });
  }, [question, text]);

  return { shown, busy, agreed: question !== undefined && agreedTo === question, agree, yes, no: modQuestions.next };
};

export { useModQuestion };
