/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { usePackReason } from './behavior/usePackReason';
import type { PackHeaderProps } from './PackHeader.type';
import { PackActions } from './sub-components/PackActions';
import { PackMetaForm } from './sub-components/PackMetaForm';
import { PackNotice } from './sub-components/PackNotice';
import { PackUsers } from './sub-components/PackUsers';
import './PackHeader.css';

const PackHeader = ({ draft, pack, issues, readOnly, builtin, onCopy }: PackHeaderProps) => {
  const reason = usePackReason(pack, issues);

  return (
    <Box className="pack-header">
      <PackActions draft={draft} packId={pack.id} readOnly={readOnly} reason={reason} />
      {readOnly ? <PackNotice pack={pack} builtin={builtin} onCopy={onCopy} /> : null}
      <PackMetaForm pack={pack} readOnly={readOnly} onChange={draft.change} />
      <PackUsers packId={pack.id} />
    </Box>
  );
};

export { PackHeader };
