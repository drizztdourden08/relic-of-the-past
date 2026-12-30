/* @layer renderer-lib @kind logic */
import type { FileAnswer, FileAsk } from '@app/race-setup/race-setup.type';
import { platformFiles } from '@app/storage/platform-files';

const fileAnswerOf = async ({ id, verb, path }: FileAsk): Promise<FileAnswer> => {
  const value = await platformFiles()[verb](path).catch(() => null);
  return { kind: 'file', id, value };
};

export { fileAnswerOf };
