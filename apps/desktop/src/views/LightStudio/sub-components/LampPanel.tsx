/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { changeScreen, screenOf } from '@app/light-editing';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { StudioSection } from '@app/studio';
import { studioCommands } from '../behavior/studio-commands';
import { useStudio } from '../behavior/useStudio';
import { LampFields } from './LampFields';
import type { LampPanelProps } from './LampPanel.type';

const LampPanel = ({ id }: LampPanelProps) => {
  const model = useStudio();
  const t = useT();
  const change = useLightStudioStore((s) => s.change);
  const { project, shot } = model;
  const lamp = screenOf(project, shot.area).lamps.find((known) => known.id === id);
  if (!lamp) return null;

  return (
    <StudioSection title={t('light-studio:lamp.title')} action={<Button size="sm" variant="ghost" onClick={() => studioCommands.remove(model)}>{t('light-studio:lamp.remove')}</Button>}>
      <LampFields
        isPlaceShown lamp={lamp}
        onChange={(patch) => change(changeScreen(project, shot.area, (screen) => ({
          ...screen, lamps: screen.lamps.map((known) => (known.id === id ? { ...known, ...patch } : known)),
        })), 'lamp')}
      />
    </StudioSection>
  );
};

export { LampPanel };
