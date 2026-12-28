/* @layer renderer-hud @kind component */
import { useLayoutInUse } from '@app/hud/layout-in-use';
import { HudLayoutPicture } from './sub-components/HudLayoutPicture';
import type { HudLayoutViewProps } from './HudLayoutView.type';

const HudLayoutView = (props: HudLayoutViewProps = {}) => {
  useLayoutInUse();

  return <HudLayoutPicture {...props} />;
};

export { HudLayoutView };
