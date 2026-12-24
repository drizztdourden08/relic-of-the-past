/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { formatBytes } from '@drizztdourden08/brock-core';
import { useT } from '@drizztdourden08/brock-react';
import { fromChoice, toChoice } from '@app/empty-choice';
import type { TrackFileFieldProps } from './TrackFileField.type';

const TrackFileField = (props: TrackFileFieldProps) => {
  const { trackNum, fileName, fileSize, options, busy, readOnly, onAssign } = props;
  const t = useT();

  return (
    <Field label={t('msu-studio:track.file.label')} hint={fileSize == null ? undefined : formatBytes(fileSize)}>
      <Select
        value={toChoice(fileName)}
        options={options}
        placeholder={t('msu-studio:track.file.placeholder')}
        searchable
        disabled={busy || readOnly}
        onChange={(value) => onAssign(trackNum, fromChoice(value))}
      />
    </Field>
  );
};

export { TrackFileField };
