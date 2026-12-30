/* @layer renderer-lib @kind logic */
import type { HomeHost } from '@app/ipc/home-link-contract.type';
import type { HomeLinkPort } from '@app/platform/home-link-port.type';
import type { HomeProof, LineEvents, LineResult, ProvenLineInput } from './home-link.type';
import { homeLine } from './home-line';
import { proveHomeHost } from './prove-home-host';
import { provenHosts } from './proven-hosts';

const certificateOf = async (port: HomeLinkPort, host: HomeHost, code: string | null): Promise<HomeProof> => {
  const known = code === null ? null : provenHosts.find(host, code);
  if (known !== null) return { ok: true, fingerprint: known };
  const proof = await proveHomeHost(port, host, code);
  if (proof.ok && code !== null) provenHosts.keep(host, code, proof.fingerprint);
  return proof;
};

const provenLine = async (port: HomeLinkPort, { host, code, path }: ProvenLineInput, events: LineEvents): Promise<LineResult | Extract<HomeProof, { ok: false }>> => {
  const isKnown = code !== null && provenHosts.find(host, code) !== null;
  const proof = await certificateOf(port, host, code);
  if (!proof.ok) return proof;
  const opened = await homeLine(port, { host: host.host, port: host.port, path, fingerprint: proof.fingerprint }, events);
  if (!('reason' in opened) || (opened.reason !== 'certificate' && opened.reason !== 'date')) return opened;
  provenHosts.drop(host);
  return isKnown ? provenLine(port, { host, code, path }, events) : opened;
};

export { provenLine };
