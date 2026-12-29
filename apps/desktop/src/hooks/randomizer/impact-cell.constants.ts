/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
const NOTE_LABEL: Readonly<Record<string, Text>> = {
  'n/a': msg('randomizer-rotp:impact.note.unused'),
};

export { NOTE_LABEL };
