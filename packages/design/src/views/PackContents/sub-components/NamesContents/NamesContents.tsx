/* @layer renderer-components @kind component */
import { NamesPackViewer } from '../../../../packs/names/NamesPackViewer';
import { readNamesPack } from '../../behavior/read-names-pack';
import { usePackRead } from '../../behavior/usePackRead';
import { ContentsStatus } from '../ContentsStatus';
import type { PackKindProps } from '../../PackContents.type';

const NamesContents = (props: PackKindProps) => {
  const { source, words } = props;
  const { data, failure } = usePackRead(source, readNamesPack);

  if (!data) return <ContentsStatus failure={failure} words={words} />;
  return <NamesPackViewer pack={data} words={words.names} />;
};

export { NamesContents };
