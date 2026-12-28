/* @layer renderer-components @kind component */
import { FilePictureField } from '../../FilePictureField';
import type { FieldControlProps } from '../SchemaFields.type';

const ArtControl = ({ label, hint, value, onChange }: FieldControlProps) => (
  <FilePictureField drawingsOnly label={label} hint={hint} file={typeof value === 'string' ? value : ''} onPick={onChange} />
);

export { ArtControl };
