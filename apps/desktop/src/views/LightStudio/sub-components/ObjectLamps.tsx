/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import { LampFields } from './LampFields';
import type { ObjectLampsProps } from './ObjectLamps.type';

const ObjectLamps = ({ object, onChange }: ObjectLampsProps) => {
  const t = useT();
  const { lamps } = object;

  return (
    <>
      {lamps.map((lamp, at) => (
        <StudioSection
          key={lamp.id}
          title={t('light-studio:lamp.number', { number: at + 1 })}
          action={<Button size="sm" variant="ghost" onClick={() => onChange(lamps.filter(({ id }) => id !== lamp.id))}>{t('light-studio:lamp.remove')}</Button>}
        >
          <LampFields isPlaceShown lamp={lamp} onChange={(patch) => onChange(lamps.map((known) => (known.id === lamp.id ? { ...known, ...patch } : known)))} />
        </StudioSection>
      ))}
    </>
  );
};

export { ObjectLamps };
