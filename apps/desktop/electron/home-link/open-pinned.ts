/* @layer electron-main @kind logic */
import { createSocketTransport, upgradeSocket } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { SocketTransport } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { HomeEnd, HomeSocketRequest } from '@app/ipc/home-link-contract.type';
import { shakeHands } from './shake-hands';

const openPinned = async ({ host, port, path, fingerprint }: HomeSocketRequest): Promise<{ transport: SocketTransport } | { reason: HomeEnd }> => {
  const shaken = await shakeHands({ host, port });
  if ('reason' in shaken) return shaken;
  const { socket, seen } = shaken;
  if (seen.fingerprint !== fingerprint || !seen.isInDate) {
    socket.destroy();
    return { reason: seen.fingerprint === fingerprint ? 'date' : 'certificate' };
  }
  try {
    await upgradeSocket(socket, { secure: true, host, port }, path);
    return { transport: createSocketTransport(socket, { client: true }) };
  } catch {
    return { reason: 'refused' };
  }
};

export { openPinned };
