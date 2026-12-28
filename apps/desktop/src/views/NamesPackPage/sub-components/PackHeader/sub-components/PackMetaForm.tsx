/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { META_FIELDS } from '../../../NamesPackPage.constants';
import type { PackMetaFormProps } from '../PackHeader.type';
import { PackMetaField } from './PackMetaField';

const PackMetaForm = (props: PackMetaFormProps) => (
  <Box className="pack-header__fields">
    {META_FIELDS.map((field) => <PackMetaField key={field} {...props} field={field} />)}
  </Box>
);

export { PackMetaForm };
