/* @layer renderer-hooks @kind hook */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon, SegmentedControl, Toggle } from '@drizztdourden08/tessera/primitives';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import { gameIdLabel, screenForGameId } from '@rotp/game-data';
import { changeScreen, screenOf } from '@app/light-editing';
import { screenName } from '@app/game/record-text';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { STAGE_PICTURES, STAGE_TOOLS } from '../LightStudio.constants';
import type { EditorBarInput } from '../sub-components/StudioEditor.type';

const useEditorBar = ({ model, isDirty, save, onReadAgain }: EditorBarInput) => {
  const t = useT();
  const { past, future, undo, redo, change } = useLightStudioStore();
  const { tool, setTool, picture, setPicture, isGridShown, toggleGrid, setView } = useLightStageStore();
  const { project, shot } = model;
  const gameId = { kind: 'overworld', screen: shot.area } as const;
  const record = screenForGameId(gameId);
  const { isFinished } = screenOf(project, shot.area);

  const groups: ToolGroup[] = [
    {
      id: 'history', label: t('light-studio:group.history'), content: (
        <>
          <Button size="sm" variant="ghost" icon={<Icon name="undo-2" />} disabled={past.length === 0} onClick={undo}>{t('light-studio:action.undo')}</Button>
          <Button size="sm" variant="ghost" icon={<Icon name="redo-2" />} disabled={future.length === 0} onClick={redo}>{t('light-studio:action.redo')}</Button>
        </>
      ),
    },
    {
      id: 'screen', label: t('light-studio:group.screen'), content: (
        <>
          <Toggle size="sm" label={t('light-studio:screen.finished')} checked={isFinished} onChange={(isOn) => change(changeScreen(project, shot.area, (screen) => ({ ...screen, isFinished: isOn })))} />
          <Button size="sm" variant="secondary" onClick={onReadAgain}>{t('light-studio:action.readAgain')}</Button>
          <Button size="sm" variant="primary" icon={<Icon name="save" />} disabled={!isDirty} onClick={() => void save()}>{t('light-studio:action.save')}</Button>
        </>
      ),
    },
  ];
  const toolbar: ToolGroup[] = [
    {
      id: 'tools', label: t('light-studio:group.tools'), content: (
        <SegmentedControl
          size="sm" aria-label={t('light-studio:group.tools')} value={tool} onChange={setTool}
          options={STAGE_TOOLS.map((value) => ({ value, label: t(`light-studio:tool.${value}`) }))}
        />
      ),
    },
    {
      id: 'picture', label: t('light-studio:group.picture'), content: (
        <SegmentedControl
          size="sm" aria-label={t('light-studio:group.picture')} value={picture} onChange={setPicture}
          options={STAGE_PICTURES.map((value) => ({ value, label: t(`light-studio:picture.${value}`) }))}
        />
      ),
    },
    {
      id: 'grid', label: t('light-studio:group.view'), content: (
        <>
          <Toggle size="sm" label={t('light-studio:view.grid')} checked={isGridShown} onChange={toggleGrid} />
          <Button size="sm" variant="ghost" onClick={() => setView({ left: 0, top: 0, zoom: 0 })}>{t('light-studio:view.fit')}</Button>
        </>
      ),
    },
  ];

  return { name: (record ? screenName(record) : undefined) ?? gameIdLabel(gameId), groups, toolbar };
};

export { useEditorBar };
