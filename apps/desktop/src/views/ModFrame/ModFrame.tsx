/* @layer renderer-components @kind component */
import { WebFrame } from '@drizztdourden08/tessera/primitives';
import { modText } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { boxAddress } from '@app/mods/box/box-address';
import { BOX_SANDBOX } from '@app/mods/box/box.constants';
import type { ModFrameProps } from './ModFrame.type';
import { useModPage } from './behavior/useModPage';
import './ModFrame.css';

const ModFrame = (props: ModFrameProps) => {
  const { mod, page } = props;
  const language = useModsStore((state) => state.language);
  const { frame, connect } = useModPage(props);

  return <WebFrame key={language} ref={frame} className="mod-frame" sandbox={BOX_SANDBOX} src={boxAddress(mod.id)} title={modText(mod.texts, language, page.title)} onLoad={connect} />;
};

export { ModFrame };
