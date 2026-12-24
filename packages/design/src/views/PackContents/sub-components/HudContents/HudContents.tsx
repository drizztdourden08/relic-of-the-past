/* @layer renderer-components @kind component */
import { HudPackViewer } from '../../../../packs/hud/HudPackViewer';
import { readHudManifest } from '../../behavior/read-hud-manifest';
import { usePackRead } from '../../behavior/usePackRead';
import { ContentsStatus } from '../ContentsStatus';
import type { PackKindProps } from '../../PackContents.type';

const HudContents = (props: PackKindProps) => {
  const { source, words } = props;
  const { data, failure } = usePackRead(source, readHudManifest);

  if (!data) return <ContentsStatus failure={failure} words={words} />;
  return <HudPackViewer manifest={data} words={words.hud} />;
};

export { HudContents };
