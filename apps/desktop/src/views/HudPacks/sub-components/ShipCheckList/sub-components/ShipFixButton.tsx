/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import type { ShipFixButtonProps } from '../ShipCheckList.type';

const ShipFixButton = (props: ShipFixButtonProps) => {
  const { row: { add, place }, fixes } = props;
  const t = useT();

  if (add) {
    return (
      <Button size="sm" disabled={fixes.needsCopy} onClick={() => fixes.add(add)}>
        {t('hud-editor:ship.add-from', { name: layoutLabel(add.source, t) })}
      </Button>
    );
  }
  return place ? (
    <Button size="sm" variant="secondary" disabled={fixes.needsCopy} onClick={() => fixes.goTo(place)}>
      {t('hud-editor:packs.go-there')}
    </Button>
  ) : null;
};

export { ShipFixButton };
