/* @layer renderer-lib @kind logic */
import { HudPackError } from '@rotp/packs';
import { LocalizedError } from '@app/storage/localized-error';
import { HUD_PROBLEM_TEXT } from './hud-problem-text.constants';

const withProblemText = async <T>(work: () => Promise<T>): Promise<T> => {
  try {
    return await work();
  } catch (err) {
    if (err instanceof HudPackError) throw new LocalizedError(HUD_PROBLEM_TEXT[err.problem](err.detail));
    throw err;
  }
};

export { withProblemText };
