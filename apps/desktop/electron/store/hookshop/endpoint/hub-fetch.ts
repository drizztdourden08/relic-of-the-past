/* @layer electron-main @kind logic */
import { mainText } from '../../../lib/main-text';
import { MOVED_STATUS, reachHub, SERVICE_MOVED } from '../../../hub/client';
import { SIGNED_OUT_MESSAGE, SITE_SIGNED_OUT_MESSAGE, UNAUTHORIZED } from '../hookshop.constants';

const refusal = (status: number, message: string): Response =>
  new Response(JSON.stringify({ error: message }), { status, headers: { 'content-type': 'application/json' } });

const hubFetch = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
  if (!new Headers(init?.headers).has('authorization')) return refusal(UNAUTHORIZED, mainText(SIGNED_OUT_MESSAGE));
  const response = await reachHub(input, init);
  if (response.status === UNAUTHORIZED) return refusal(UNAUTHORIZED, mainText(SITE_SIGNED_OUT_MESSAGE));
  return response.status === MOVED_STATUS ? refusal(MOVED_STATUS, mainText(SERVICE_MOVED)) : response;
};

export { hubFetch };
