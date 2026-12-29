/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { STAGE_TOOLS } from '../LightStudio.constants';

const ToolSwitch = () => {
  const t = useT();
  const { tool, setTool } = useLightStageStore();

  return (
    <SegmentedControl
      size="sm" aria-label={t('light-studio:group.tools')} value={tool} onChange={setTool}
      options={STAGE_TOOLS.map((value) => ({ value, label: t(`light-studio:tool.${value}`) }))}
    />
  );
};

export { ToolSwitch };
