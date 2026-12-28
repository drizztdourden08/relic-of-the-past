/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { ANY_SEAT, ANY_SEAT_LABEL } from '../LobbySetup.constants';
import type { SeatFieldProps } from '../LobbySetup.type';

const SeatField = ({ seats, picked, onPick, disabled, streamer }: SeatFieldProps) => {
  const t = useT();
  const text = useText();
  const labelOf = (seat: string, at: number): string => (streamer ? t('compounds:lobby-setup.seat-number', { number: at + 1 }) : seat);
  return (
    <Field label={t('compounds:lobby-setup.seat')}>
      <Select
        value={picked !== null && seats.includes(picked) ? picked : ANY_SEAT}
        options={[{ value: ANY_SEAT, label: text(ANY_SEAT_LABEL) }, ...seats.map((seat, at) => ({ value: seat, label: labelOf(seat, at) }))]}
        disabled={disabled}
        onChange={(next) => onPick(next === ANY_SEAT ? null : next)}
      />
    </Field>
  );
};

export { SeatField };
