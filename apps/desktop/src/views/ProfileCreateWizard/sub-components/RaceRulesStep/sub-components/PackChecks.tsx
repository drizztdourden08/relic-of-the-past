/* @layer renderer-components @kind component */
import { useEffect, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Checkbox, Field, Stack } from '@drizztdourden08/tessera/primitives';
import { racePackChoices } from '../behavior/race-pack-choices';
import type { PackChecksProps, PackChoice } from '../RaceRulesStep.type';

const PackChecks = ({ kind, chosen, onChange }: PackChecksProps) => {
  const t = useT();
  const [packs, setPacks] = useState<readonly PackChoice[]>([]);

  useEffect(() => {
    let live = true;
    void racePackChoices(kind).then((found) => { if (live) setPacks(found); });
    return () => { live = false; };
  }, [kind]);

  if (packs.length === 0) return null;
  return (
    <Field label={t('race:packs.label')}>
      <Stack gap="xs">
        {packs.map(({ id, name }) => (
          <Checkbox key={id} label={name} checked={chosen.includes(id)} onChange={(on) => onChange(on ? [...chosen, id] : chosen.filter((other) => other !== id))} />
        ))}
      </Stack>
    </Field>
  );
};

export { PackChecks };
