/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { usePackReviewStore } from '@app/stores/pack-review-store';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';
import { isOptionShown } from './is-option-shown';
import { NOTIFICATION_OPTIONS } from './notifications.constants';
import type { NotificationKey } from './notifications.type';

const NotificationsRow = ({ settings, onChange, disabled }: ControlContext) => {
  const text = useText();
  const isReviewer = usePackReviewStore((s) => s.isReviewer);
  const options = useMemo(
    () => NOTIFICATION_OPTIONS.filter((option) => isOptionShown(option, isReviewer)).map(({ key, label }) => ({ value: key, label: text(label) })),
    [text, isReviewer],
  );
  const value = options.map((option) => option.value).filter((key) => settings[key]);
  const handleChange = (next: NotificationKey[]) => onChange(Object.fromEntries(options.map(({ value: key }) => [key, next.includes(key)])));
  const control = <ToggleGroup<NotificationKey> value={value} options={options} onChange={handleChange} disabled={disabled} />;
  return <KeyedControlRow settingKey="notifications" input={{ kind: 'custom', control }} disabled={disabled} />;
};

export { NotificationsRow };
