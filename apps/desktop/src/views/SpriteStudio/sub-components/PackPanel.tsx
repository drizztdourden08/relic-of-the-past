/* @layer renderer-components @kind component */
import { StudioPanelContent } from '@app/studio';
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { PackList } from './PackList';

const PackPanel = ({ model }: StudioScreenProps) => {
  const { host, view, actions } = model;

  return (
    <StudioPanelContent>
      <PackList
        packs={host.packs}
        selectedId={view.pack?.id}
        onSelect={view.selectPack}
        onCreate={() => void actions.create()}
        onMove={actions.move}
        onToggle={(packId, on) => void host.setPackOn(packId, on)}
        onRemove={(packId) => void host.removePack(packId)}
        onPackage={() => view.openDialog('package')}
      />
    </StudioPanelContent>
  );
};

export { PackPanel };
