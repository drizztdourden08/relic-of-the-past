/* @layer electron-main @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { mainText } from '../../lib/main-text';
import { apiError } from './api-error';
import { HUB_UNREACHABLE_STATUS } from './client.constants';

const reachHub = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
  try {
    return await fetch(input, init);
  } catch {
    throw apiError(HUB_UNREACHABLE_STATUS, mainText(msg('main:hookshop.unreachable')));
  }
};

export { reachHub };
