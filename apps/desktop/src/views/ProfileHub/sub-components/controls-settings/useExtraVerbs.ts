/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import type { FunctionMapping, GameSettings } from '@rotp/features';
import { clashName } from './clash-name';
import { coreVerbDefs } from './core-verbs.constants';
import { extraVerbsShown } from './extra-verbs-shown';
import { notedVerbDefs } from './noted-verb-defs';
import { useActiveInputProfile } from './useActiveInputProfile';
import { useProfileBindings } from './useProfileBindings';
import { useProfileLayout } from './useProfileLayout';

const useExtraVerbs = (settings: GameSettings, functions: readonly FunctionMapping[]) => {
  const t = useT();
  const text = useText();
  const { activeInputProfileId, modernScheme: scheme, vanillaSafe } = settings;
  const profile = useActiveInputProfile(activeInputProfileId);
  const bindings = useProfileBindings(profile);
  const layout = useProfileLayout(profile);

  const verbs = useMemo(
    () => notedVerbDefs({ defs: coreVerbDefs(t), bindings, scheme, functions, nameOf: clashName(t, text), t }),
    [bindings, scheme, functions, t, text],
  );
  const extraVerbs = useMemo(() => extraVerbsShown({ layout, vanillaSafe }), [layout, vanillaSafe]);
  return { verbs, extraVerbs };
};

export { useExtraVerbs };
