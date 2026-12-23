/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';

/** The column names over the catalogue table. */
const RawTableHead = () => {
  const t = useT();

  return (
    <Box className="save-studio__raw-row save-studio__raw-row--head">
      <Box className="save-studio__raw-cell">{t('save-studio-raw:table.offset')}</Box>
      <Box className="save-studio__raw-cell">{t('save-studio-raw:table.field')}</Box>
      <Box className="save-studio__raw-cell">{t('save-studio-raw:table.group')}</Box>
      <Box className="save-studio__raw-cell">{t('save-studio-raw:table.value')}</Box>
      <Box className="save-studio__raw-cell">{t('save-studio-raw:table.owner')}</Box>
    </Box>
  );
};

export { RawTableHead };
