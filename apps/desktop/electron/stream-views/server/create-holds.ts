/* @layer electron-main @kind logic */
import type { Clients } from './create-clients';
import { sendText } from './send-to-client';
import { HOLD_STEP_MS } from './server.constants';
import type { Client } from './server.type';

const soundDelayFor = ({ address }: Client, all: readonly Client[]): number | null => {
  const delays = all.flatMap((client) => {
    const delay = client.sound && !client.preview && client.address === address ? client.soundReport?.delayMs : null;
    return typeof delay === 'number' ? [delay] : [];
  });
  return delays.length === 0 ? null : Math.max(...delays);
};

const isSettled = (sent: number | null, wanted: number | null): boolean =>
  (sent === null || wanted === null ? sent === wanted : Math.abs(sent - wanted) < HOLD_STEP_MS);

const createHolds = (clients: Clients, inStep: () => boolean) => ({
  tell: (): void => {
    const all = clients.list();
    for (const client of all) {
      if (client.sound || client.preview) continue;
      const wanted = inStep() ? soundDelayFor(client, all) : null;
      if (isSettled(client.hold, wanted)) continue;
      client.hold = wanted;
      sendText(client, JSON.stringify({ hold: wanted }));
    }
  },
});

export { createHolds };
