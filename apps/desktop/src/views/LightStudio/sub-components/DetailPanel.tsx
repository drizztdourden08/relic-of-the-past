/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { pickedPart } from '../behavior/picked-part';
import { useStudio } from '../behavior/useStudio';
import { EntityPanel } from './EntityPanel';
import { GroundPanel } from './GroundPanel';
import { LampPanel } from './LampPanel';
import { MoodPanel } from './MoodPanel';
import { ObjectPanel } from './ObjectPanel';
import { OutlinePanel } from './OutlinePanel';

const DetailPanel = () => {
  const model = useStudio();
  const t = useT();
  const { tool, selection, part } = useLightStageStore();
  const picked = pickedPart(model, selection, part);

  return (
    <>
      <Text variant="caption" tone="muted">{t(`light-studio:toolHint.${tool}`)}</Text>
      {tool === 'ground' && <GroundPanel />}
      {tool === 'outline' && <OutlinePanel />}
      {selection?.kind === 'lamp' && <LampPanel id={selection.id} />}
      {tool !== 'ground' && picked && <ObjectPanel picked={picked} />}
      <MoodPanel />
      <EntityPanel />
    </>
  );
};

export { DetailPanel };
