/* @layer electron-main @kind logic */
import { mainText } from '../../lib/main-text';
import { apiError } from './api-error';
import { HUB_UNREACHABLE_MESSAGE, HUB_UNREACHABLE_STATUS } from './client.constants';

const reachHub = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
  try {
    return await fetch(input, init);
  } catch {
    throw apiError(HUB_UNREACHABLE_STATUS, mainText(HUB_UNREACHABLE_MESSAGE));
  }
};

export { reachHub };
