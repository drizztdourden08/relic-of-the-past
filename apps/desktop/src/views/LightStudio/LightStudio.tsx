/* @layer renderer-components @kind component */
import { useEffect } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, EmptyState, Icon } from '@drizztdourden08/tessera/primitives';
import { loadLightProject } from '@app/light-project';
import { useAreaShot } from './behavior/useAreaShot';
import { useStudioModel } from './behavior/useStudioModel';
import { StudioEditor } from './sub-components/StudioEditor';
import type { LightStudioProps } from './LightStudio.type';
import './LightStudio.css';

const LightStudio = ({ isGameRunning }: LightStudioProps) => {
  const t = useT();
  const { shot, readAgain } = useAreaShot(isGameRunning);
  const model = useStudioModel(shot);
  useEffect(() => { void loadLightProject(); }, []);

  return (
    <Box className="light-studio">
      {model
        ? <StudioEditor model={model} onReadAgain={readAgain} />
        : <EmptyState size="hero" icon={<Icon name="sun" />} title={t('light-studio:empty.title')} message={t(isGameRunning ? 'light-studio:empty.outside' : 'light-studio:empty.start')} />}
    </Box>
  );
};

export { LightStudio };
