/* @layer renderer-lib @kind logic */
import type { HomeAnswer, HomeHost } from '@app/ipc/home-link-contract.type';
import type { HomeLinkPort } from '@app/platform/home-link-port.type';
import { HTTP_OK } from './home-link.constants';
import type { HomeProof } from './home-link.type';
import { homeProofOf } from './home-proof-of';
import { readHomeProofs } from './read-home-proofs';

const judge = async (answer: Extract<HomeAnswer, { kind: 'answer' }>, code: string): Promise<HomeProof> => {
  const { fingerprint, isInDate, status, body } = answer;
  const given = status === HTTP_OK ? readHomeProofs(body) : null;
  if (given === null) return { ok: false, reason: 'old-host' };
  const proof = await homeProofOf(code, given.salt, fingerprint);
  if (proof === null || !given.proofs.includes(proof)) return { ok: false, reason: 'not-host' };
  return isInDate ? { ok: true, fingerprint } : { ok: false, reason: 'expired' };
};

const proveHomeHost = async (port: Pick<HomeLinkPort, 'ask'>, { host, port: number }: HomeHost, code: string | null): Promise<HomeProof> => {
  if (code === null) return { ok: false, reason: 'no-code' };
  const answer = await port.ask({ host, port: number });
  if (answer.kind === 'silent') return { ok: false, reason: 'silent' };
  return answer.kind === 'no-tls' ? { ok: false, reason: 'old-host' } : judge(answer, code);
};

export { proveHomeHost };
