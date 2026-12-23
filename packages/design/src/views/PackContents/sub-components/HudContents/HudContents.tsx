/* @layer renderer-components @kind component */
import { HudPackViewer } from '../../../../packs/hud/HudPackViewer';
import { readHudManifest } from '../../behavior/read-hud-manifest';
import { usePackRead } from '../../behavior/usePackRead';
import { ContentsStatus } from '../ContentsStatus';
import type { PackSourceProps } from '../../PackContents.type';

const HudContents = (props: PackSourceProps) => {
  const { source } = props;
  const { data, error } = usePackRead(source, readHudManifest);

  if (!data) return <ContentsStatus error={error} />;
  return <HudPackViewer manifest={data} />;
};

export { HudContents };
