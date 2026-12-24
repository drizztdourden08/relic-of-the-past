/* @layer store-site @kind component */
import { DropZone, Field } from '@drizztdourden08/tessera/primitives';
import type { DropZoneStatus } from '@drizztdourden08/tessera/primitives';
import { formatBytes } from '@rotp/hub-client';
import { KIND_LABELS } from '../../../kinds';
import { PACK_ACCEPT } from '../Publish.constants';
import type { PackState } from '../behavior/usePack.type';
import type { PackFieldProps } from './PackField.type';

const readyStatus = ({ file, kind, problem }: PackState): DropZoneStatus | undefined => {
  if (!file || !kind || problem) return undefined;
  return { tone: 'success', message: `Ready: ${file.name}, a ${KIND_LABELS[kind]} pack of ${formatBytes(file.size)}` };
};

const PackField = (props: PackFieldProps) => {
  const { pack, error, onLeave } = props;
  const drop = (files: File[]) => {
    pack.drop(files);
    onLeave();
  };
  return (
    <Field label="Pack" error={error}>
      <DropZone
        accept={PACK_ACCEPT}
        label={pack.file ? 'Drop or paste another pack to replace it' : 'Drop the pack here'}
        hint=".msul music, .rsp character, .rlang language, .rnames names or .rhud HUD"
        status={readyStatus(pack)}
        onDrop={drop}
      />
    </Field>
  );
};

export { PackField };
