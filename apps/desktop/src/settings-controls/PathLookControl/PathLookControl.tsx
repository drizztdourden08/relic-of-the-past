/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import type { PathLook } from '@rotp/features';
import { PATH_LOOKS } from './PathLookControl.constants';
import type { PathLookControlProps } from './PathLookControl.type';
import { PathPreview } from './sub-components/PathPreview';
import './PathLookControl.css';

const PathLookControl = ({ settings, onChange, disabled }: PathLookControlProps) => {
  const t = useT();
  const options = useMemo(() => PATH_LOOKS.map((value) => ({ value, label: t(`path:look.${value}`), disabled })), [t, disabled]);
  const handleChange = useCallback((pathLook: PathLook) => onChange({ pathLook }), [onChange]);

  return (
    <Box className="path-look-control">
      <SegmentedControl<PathLook>
        label={t('path:look.label')}
        description={t('path:look.description')}
        value={settings.pathLook}
        options={options}
        onChange={handleChange}
      />
      <Box className="path-look-control__previews">
        {PATH_LOOKS.map((look) => <PathPreview key={look} look={look} settings={settings} isActive={look === settings.pathLook} />)}
      </Box>
    </Box>
  );
};

export { PathLookControl };
