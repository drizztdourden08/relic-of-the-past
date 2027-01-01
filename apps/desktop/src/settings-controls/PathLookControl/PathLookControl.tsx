/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { PreviewSelector } from '@drizztdourden08/tessera/composites';
import type { PathLook } from '@rotp/features';
import { PATH_LOOKS } from './PathLookControl.constants';
import type { PathLookControlProps } from './PathLookControl.type';
import { PathPreview } from './sub-components/PathPreview';
import './PathLookControl.css';

const PathLookControl = ({ settings, onChange, disabled }: PathLookControlProps) => {
  const t = useT();
  const options = PATH_LOOKS.map((value) => ({
    value,
    label: t(`path:look.${value}`),
    preview: <PathPreview look={value} settings={settings} />,
  }));
  const handleChange = useCallback((pathLook: PathLook) => onChange({ pathLook }), [onChange]);
  return <PreviewSelector label={t('path:look.label')} value={settings.pathLook} options={options} columns={2} onChange={handleChange} disabled={disabled} />;
};

export { PathLookControl };
