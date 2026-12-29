/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Button, Status } from '@drizztdourden08/tessera/primitives';
import { SettingsRow } from '@drizztdourden08/tessera/composites';
import { openSetting } from '@app/settings-nav/open-setting';
import { TRICK_TONES } from './tricks-settings.constants';
import type { TrickRowProps } from './tricks-settings.type';

const TrickRow = (props: TrickRowProps) => {
  const { id, name, how, state, mark, opens } = props.line;
  const handleOpen = useCallback(() => {
    if (opens !== null) openSetting(opens);
  }, [opens]);
  const control = opens === null
    ? <Status tone={TRICK_TONES[state]} dot>{mark}</Status>
    : <Button variant="ghost" size="sm" onClick={handleOpen}><Status tone={TRICK_TONES[state]} dot>{mark}</Status></Button>;
  return <SettingsRow id={`trick-${id}`} title={name} description={how} input={{ kind: 'custom', control }} />;
};

export { TrickRow };
