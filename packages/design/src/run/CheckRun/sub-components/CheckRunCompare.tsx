/* @layer site-kit @kind component */
import { Field, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { sameCode } from '@rotp/run-record';
import type { CheckRunCompareProps } from '../CheckRun.type';

const CheckRunCompare = ({ words, code, typed, setTyped }: CheckRunCompareProps) => (
  <>
    <Field label={words.compare}>
      <TextInput value={typed} placeholder={code.replace(/[^-]/g, '0')} onChange={(event) => setTyped(event.target.value)} />
    </Field>
    {typed !== '' && <Text as="p" role="status">{sameCode(typed, code) ? words.same : words.different}</Text>}
  </>
);

export { CheckRunCompare };
