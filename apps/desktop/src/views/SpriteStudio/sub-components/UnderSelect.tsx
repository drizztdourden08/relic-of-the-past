/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Select } from '@drizztdourden08/tessera/primitives';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { UNDER_MODES } from '../SpriteStudio.constants';

const UnderSelect = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { view } = editor;

  return (
    <Select
      size="sm"
      aria-label={t('views-sprite-studio:editor.under')}
      value={view.under}
      options={UNDER_MODES.map((under) => ({ value: under, label: t(`views-sprite-studio:under.${under}`) }))}
      onChange={(under) => view.setUnder(UNDER_MODES.find((known) => known === under) ?? 'none')}
    />
  );
};

export { UnderSelect };
