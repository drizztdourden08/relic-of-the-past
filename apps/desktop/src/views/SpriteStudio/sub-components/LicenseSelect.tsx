/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { Select } from '@drizztdourden08/tessera/primitives';
import { LICENSES } from '@rotp/hub-contracts';
import type { LicenseSelectProps } from './LicenseSelect.type';

const LicenseSelect = ({ value, onChange, ...name }: LicenseSelectProps) => {
  const text = useText();
  const options = useMemo(
    () => LICENSES.map(({ id, label, description }) => ({ value: id, label, description: text(description) })),
    [text],
  );

  return <Select aria-label={name['aria-label']} value={value} options={options} onChange={onChange} />;
};

export { LicenseSelect };
