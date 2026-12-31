/* @layer packages @kind logic */
import type { ModProblem } from '../../manifest/mod-problem.type';
import { ModReadError } from '../../read/mod-read-error';

const caught = async (read: () => Promise<unknown>): Promise<ModProblem | null> => {
  try {
    await read();
    return null;
  } catch (error) {
    if (error instanceof ModReadError) return error.problem;
    throw error;
  }
};

export { caught };
