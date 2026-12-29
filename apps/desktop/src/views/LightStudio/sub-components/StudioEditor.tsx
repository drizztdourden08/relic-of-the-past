/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { Callout, Status } from '@drizztdourden08/tessera/primitives';
import { STUDIO_EDITOR_MIN_WIDTH, StudioPanelContent } from '@app/studio';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { areaName } from '../behavior/area-name';
import { useEditorBar } from '../behavior/useEditorBar';
import { useLightGuard } from '../behavior/useLightGuard';
import { useSaveLight } from '../behavior/useSaveLight';
import { useStudio } from '../behavior/useStudio';
import { DETAIL_PANEL_WIDTH, OBJECT_PANEL_WIDTH } from '../LightStudio.constants';
import { DetailPanel } from './DetailPanel';
import { ObjectList } from './ObjectList';
import { OpenList } from './OpenList';
import type { StudioEditorProps } from './StudioEditor.type';
import { StudioStage } from './StudioStage';

const StudioEditor = ({ onReadAgain }: StudioEditorProps) => {
  const model = useStudio();
  const t = useT();
  const { project, saved } = useLightStudioStore();
  const { save, problem } = useSaveLight();
  const isDirty = project !== saved;
  useLightGuard(isDirty, save);
  const { groups, toolbar } = useEditorBar({ isDirty, save, onReadAgain });

  return (
    <StudioLayout
      editorLabel={t('light-studio:title')}
      compactToolbar
      editorMinWidth={STUDIO_EDITOR_MIN_WIDTH}
      bar={{
        title: areaName(model.shot.area),
        caption: t('light-studio:caption'),
        status: <Status tone={isDirty ? 'warning' : 'neutral'} variant="pill" size="sm">{t(isDirty ? 'light-studio:status.changed' : 'light-studio:status.saved')}</Status>,
        groups,
        notices: problem ? <Callout tone="danger">{t('light-studio:status.problem', { problem })}</Callout> : undefined,
      }}
      toolbar={toolbar}
      start={{
        title: t('light-studio:objects.panel'), width: OBJECT_PANEL_WIDTH, storageKey: 'light-studio-objects',
        content: <StudioPanelContent><ObjectList /><OpenList /></StudioPanelContent>,
      }}
      end={{
        title: t('light-studio:detail.panel'), width: DETAIL_PANEL_WIDTH, storageKey: 'light-studio-detail',
        content: <StudioPanelContent><DetailPanel /></StudioPanelContent>,
      }}
    >
      <StudioStage onSave={() => void save()} />
    </StudioLayout>
  );
};

export { StudioEditor };
