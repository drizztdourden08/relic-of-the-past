/* @layer renderer-app @kind logic */
import { toast } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { ModReadError, readRmod } from '@rotp/mods';
import { problemText } from '../text/problem-text';
import { askForRmod } from './ask-for-rmod';

const reasonOf = (error: unknown): Text => (error instanceof ModReadError ? problemText(error.problem) : msg('mods:problem.damaged', { detail: '' }));

const askForFile = async (name: string, bytes: Uint8Array | null, text: (text: Text) => string): Promise<void> => {
  try {
    if (bytes === null) throw new ModReadError({ kind: 'too-large', detail: '' });
    await askForRmod(await readRmod(bytes));
  } catch (error) {
    toast(text(msg('mods:file-refused', { name, reason: text(reasonOf(error)) })), { variant: 'danger' });
  }
};

export { askForFile };
