/* @layer packages @kind constants */
import { ADDS_FIELDS } from './adds-fields.constants';
import { TOP_FIELDS } from './top-fields.constants';

const FIELD_ENTRIES = new Map(Object.entries({ ...TOP_FIELDS, ...ADDS_FIELDS }));

export { FIELD_ENTRIES };
