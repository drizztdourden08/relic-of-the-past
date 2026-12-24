/* @layer renderer-components @kind component */
import { Box, Field, Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { HookshopEmpty } from '@app/views/Store/sub-components/HookshopEmpty';
import { usePackSelect } from './usePackSelect';
import type { PackSelectProps } from './names-pane.type';

const PackSelect = ({ pack }: PackSelectProps) => {
  const t = useT();
  const { options, value, pick, hint, empty, disabled } = usePackSelect(pack);
  const error = pack.state === 'failed' ? t('language-names:pack.failed') : undefined;

  if (empty) return <HookshopEmpty message={t('data-manager:names-packs.none')} kind="names" />;

  return (
    <Box className="names-pane__pack">
      <Field label={t('language-names:pack.label')} width="full" hint={hint} error={error}>
        <Select options={options} value={value} searchable disabled={disabled} onChange={pick} />
      </Field>
    </Box>
  );
};

export { PackSelect };
