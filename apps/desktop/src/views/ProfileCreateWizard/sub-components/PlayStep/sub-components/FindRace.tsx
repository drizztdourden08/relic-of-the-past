/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Button, Callout, Field, Flex, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { useFindRace } from '../../../behavior/useFindRace';
import { foundRaceRows } from '../../../behavior/found-race-rows';
import { LOBBY_CODE_LENGTH } from '../PlayStep.constants';
import type { PlayStepProps } from '../PlayStep.type';

const FindRace = ({ values, update }: PlayStepProps) => {
  const t = useT();
  const text = useText();
  const { online } = values;
  const { find, canFind } = useFindRace({ values, update });
  const { search, code } = online;

  return (
    <Stack gap="md">
      <Flex gap="md" align="end">
        {online.via === 'archipelia' && <Field label={t('race-lobby:code.label')}>
          <TextInput type="text" spellCheck={false} maxLength={LOBBY_CODE_LENGTH} value={code} onChange={(e) => update({ online: { ...online, code: e.target.value.toUpperCase(), search: { kind: 'none' } } })} />
        </Field>}
        <Button variant="secondary" disabled={!canFind} onClick={find}>{t(search.kind === 'looking' ? 'race-lobby:finding' : 'race-lobby:find')}</Button>
      </Flex>
      {search.kind === 'refused' && <Callout tone="warning">{text(search.text)}</Callout>}
      {search.kind === 'found' && <FactsPanel layout="rows" framed groups={[foundRaceRows(search.race, t)]} />}
    </Stack>
  );
};

export { FindRace };
