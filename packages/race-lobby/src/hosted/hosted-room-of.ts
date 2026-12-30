/* @layer packages @kind logic */
import type { HostedRoom, HostedRoomInput, HostedStart } from './hosted-room.type';
import { LOOPBACK_SERVER, PORT_AT_END } from './hosted-room.constants';

const schemeOf = ({ tls }: HostedStart['room']): string => {
  if (tls === 'yes') return 'wss://';
  return tls === 'no' ? 'ws://' : '';
};

const addressOf = (server: string, { host, port, localAddress }: HostedStart['room']): string =>
  (localAddress !== undefined && LOOPBACK_SERVER.test(server.trim()) ? localAddress : `${host}:${port}`);

const movedAddress = (address: string, movedTo: string | null): string => {
  const port = PORT_AT_END.exec(movedTo ?? '')?.[1];
  return port === undefined ? address : address.replace(PORT_AT_END, `:${port}`);
};

const hostedRoomOf = ({ server, started: { room, slots }, movedTo }: HostedRoomInput): HostedRoom | null => {
  const [slot] = slots;
  if (slot === undefined) return null;
  return {
    serverUrl: `${schemeOf(room)}${movedAddress(addressOf(server, room), movedTo)}`,
    slotName: slot.name,
    ...(room.password === undefined ? {} : { password: room.password }),
  };
};

export { hostedRoomOf };
