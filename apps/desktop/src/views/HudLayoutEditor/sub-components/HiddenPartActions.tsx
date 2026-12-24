/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Tooltip } from '@drizztdourden08/tessera/primitives';
import { valuesText } from '@app/hud-layout-editing/hidden-part';
import type { HiddenPartActionsProps } from './HiddenPartActions.type';

const HiddenPartActions = (props: HiddenPartActionsProps) => {
  const { part, shown, onSetValues } = props;
  const { isShown, place, values } = part;
  const t = useT();

  return (
    <>
      {place && (
        <Button size="sm" onClick={() => (isShown ? shown.hide(place) : shown.show(place))}>
          {isShown ? t('hud-editor:stage-hidden.hide') : t('hud-editor:stage-hidden.show')}
        </Button>
      )}
      {values && (
        <Tooltip content={t('hud-editor:stage-hidden.set-hint')}>
          <Button size="sm" onClick={() => onSetValues(values)}>
            {t('hud-editor:stage-hidden.set', { values: valuesText(values) })}
          </Button>
        </Tooltip>
      )}
    </>
  );
};

export { HiddenPartActions };
