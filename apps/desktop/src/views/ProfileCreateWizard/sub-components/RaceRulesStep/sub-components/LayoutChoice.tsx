/* @layer renderer-components @kind component */
import { useEffect, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Field } from '@drizztdourden08/tessera/primitives';
import { DEFAULT_LAYOUT } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { HudLayoutPicker } from '@app/compounds/HudLayoutPicker';
import { listLayouts } from '@app/hud/layout-document-io';
import type { LayoutChoiceProps } from '../RaceRulesStep.type';

const LayoutChoice = ({ value, onChange }: LayoutChoiceProps) => {
  const t = useT();
  const [layouts, setLayouts] = useState<readonly HudLayout[]>([]);

  useEffect(() => {
    let live = true;
    void listLayouts().then((found) => { if (live) setLayouts(found); });
    return () => { live = false; };
  }, []);

  return (
    <Field label={t('settings-hud:hud-layout.label')}>
      <HudLayoutPicker label={t('settings-hud:hud-layout.label')} value={value ?? DEFAULT_LAYOUT.id} layouts={layouts} onChange={onChange} />
    </Field>
  );
};

export { LayoutChoice };
