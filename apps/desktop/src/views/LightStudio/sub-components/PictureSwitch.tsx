/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { STAGE_PICTURES } from '../LightStudio.constants';

const PictureSwitch = () => {
  const t = useT();
  const { picture, setPicture } = useLightStageStore();

  return (
    <SegmentedControl
      size="sm" aria-label={t('light-studio:group.picture')} value={picture} onChange={setPicture}
      options={STAGE_PICTURES.map((value) => ({ value, label: t(`light-studio:picture.${value}`) }))}
    />
  );
};

export { PictureSwitch };
