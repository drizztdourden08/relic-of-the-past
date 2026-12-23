/* @layer renderer-components @kind component */
import { NamesPackViewer } from '../../../../packs/names/NamesPackViewer';
import { readNamesPack } from '../../behavior/read-names-pack';
import { usePackRead } from '../../behavior/usePackRead';
import { ContentsStatus } from '../ContentsStatus';
import type { PackSourceProps } from '../../PackContents.type';

const NamesContents = (props: PackSourceProps) => {
  const { source } = props;
  const { data, error } = usePackRead(source, readNamesPack);

  if (!data) return <ContentsStatus error={error} />;
  return <NamesPackViewer pack={data} />;
};

export { NamesContents };
