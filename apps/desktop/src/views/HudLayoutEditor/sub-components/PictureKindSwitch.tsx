/* @layer renderer-components @kind component */
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { PictureKindSwitchProps } from './PictureField.type';

const PictureKindSwitch = (props: PictureKindSwitchProps) => {
  const t = useT();
  const { label, bound, live, onChange } = props;
  if (live.length === 0 && bound === null) return null;

  return (
    <SegmentedControl
      size="sm"
      aria-label={t('hud-editor:picture.kind', { label })}
      value={bound === null ? 'file' : 'live'}
      options={[
        { value: 'file', label: t('hud-editor:picture.fixed') },
        { value: 'live', label: t('hud-editor:picture.live') },
      ]}
      onChange={(kind) => onChange(kind === 'live' ? { from: 'data', name: live[0]?.name ?? '' } : '')}
    />
  );
};

export { PictureKindSwitch };
