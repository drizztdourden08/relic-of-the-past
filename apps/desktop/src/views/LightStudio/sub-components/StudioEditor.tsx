/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { Callout, Status } from '@drizztdourden08/tessera/primitives';
import { STUDIO_EDITOR_MIN_WIDTH, StudioPanelContent } from '@app/studio';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { useEditorBar } from '../behavior/useEditorBar';
import { useLightGuard } from '../behavior/useLightGuard';
import { useSaveLight } from '../behavior/useSaveLight';
import { DETAIL_PANEL_WIDTH, OBJECT_PANEL_WIDTH } from '../LightStudio.constants';
import { DetailPanel } from './DetailPanel';
import { ObjectList } from './ObjectList';
import { OpenList } from './OpenList';
import type { StudioEditorProps } from './StudioEditor.type';
import { StudioStage } from './StudioStage';

const StudioEditor = ({ model, onReadAgain }: StudioEditorProps) => {
  const t = useT();
  const { project, saved } = useLightStudioStore();
  const { save, problem } = useSaveLight();
  const isDirty = project !== saved;
  useLightGuard(isDirty, save);
  const { name, groups, toolbar } = useEditorBar({ model, isDirty, save, onReadAgain });

  return (
    <StudioLayout
      editorLabel={t('light-studio:title')}
      compactToolbar
      editorMinWidth={STUDIO_EDITOR_MIN_WIDTH}
      bar={{
        title: name,
        caption: t('light-studio:caption'),
        status: <Status tone={isDirty ? 'warning' : 'neutral'} variant="pill" size="sm">{t(isDirty ? 'light-studio:status.changed' : 'light-studio:status.saved')}</Status>,
        groups,
        notices: problem ? <Callout tone="danger">{t('light-studio:status.problem', { problem })}</Callout> : undefined,
      }}
      toolbar={toolbar}
      start={{
        title: t('light-studio:objects.panel'), width: OBJECT_PANEL_WIDTH, storageKey: 'light-studio-objects',
        content: <StudioPanelContent><ObjectList model={model} /><OpenList model={model} /></StudioPanelContent>,
      }}
      end={{
        title: t('light-studio:detail.panel'), width: DETAIL_PANEL_WIDTH, storageKey: 'light-studio-detail',
        content: <StudioPanelContent><DetailPanel model={model} /></StudioPanelContent>,
      }}
    >
      <StudioStage model={model} onSave={() => void save()} />
    </StudioLayout>
  );
};

export { StudioEditor };
