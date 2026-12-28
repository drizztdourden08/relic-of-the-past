/* @layer tests @kind test */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { deathLinkToastText } from '@drizztdourden08/brock-randomizer/archipelago';
import type { DeathLinkNotice, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { AP_WORLD_VERSION } from '@rotp/randomizer';
import { createFakeServer } from './ap-fake-server';
import { createFakeCore } from './ap-fake-core';
import { collectNotices, createOnlineClient } from './ap-protocol-harness';
import type { FakeRoom } from './ap-fake-server';

vi.mock('@app/log-bus', () => {
  const quiet = (): void => undefined;
  return { log: { core: quiet, app: quiet, randomizer: quiet, wasm: quiet, ipc: quiet, sim: quiet, error: quiet } };
});

const OWN = 'Relic of the Past';
const MAX_CAUSE_LENGTH = 90;
const CAUSE = 'Shipwrecked by King Harkinian';

const room = (): FakeRoom => ({
  games: {
    [OWN]: { item_name_to_id: { Bow: 100 }, location_name_to_id: { 'check-001': 1 }, checksum: 'own-1' },
    Other: { item_name_to_id: { 'Other Sword': 500 }, location_name_to_id: { 'Other Place': 900 }, checksum: 'other-1' },
  },
  items: [],
  checked: [],
  missing: [1],
  players: [{ team: 0, slot: 1, alias: 'Link', name: 'Link' }, { team: 0, slot: 2, alias: 'Drizztdourden_', name: 'Drizztdourden_' }],
  slotInfo: {
    1: { name: 'Link', game: OWN, type: 1, group_members: [] },
    2: { name: 'Drizztdourden_', game: 'Other', type: 1, group_members: [] },
  },
  slotData: {
    worldVersion: AP_WORLD_VERSION, options: { goal: 'ganon' }, medallions: { mire: 'Ether', turtleRock: 'Quake' },
    preRolled: { shopPrices: [10] }, deathLink: true,
  },
  placements: { 1: { item: 100, location: 1, player: 1, flags: 0 } },
  refusedUrls: new Set(),
});

const settle = async (): Promise<void> => {
  for (let i = 0; i < 60; i += 1) await Promise.resolve();
};

const boot = async () => {
  const server = createFakeServer(room());
  const core = createFakeCore();
  const lines: string[] = [];
  const notices: OnlineNotice[] = [];
  const session = createOnlineClient(
    { url: 'localhost:38281', slotName: 'Link', deathLink: true },
    { core, createSocket: server.createSocket },
  );
  const collected = collectNotices(session);
  const unsubscribe = session.client.onEvent(() => {
    for (const notice of collected.notices.splice(0)) {
      if (notice.kind !== 'deathLink') continue;
      notices.push(notice);
      lines.push(notice.parts.map((part) => part.text).join(''));
    }
  });
  await session.start();
  await settle();
  const bounce = async (source: string, cause: string): Promise<void> => {
    server.push([{ cmd: 'Bounced', tags: ['DeathLink'], data: { source, time: 0, cause } }]);
    await settle();
  };
  return { server, core, lines, notices, bounce, stop: () => { unsubscribe(); collected.stop(); session.stop(); } };
};

beforeEach(() => {
  vi.useFakeTimers();
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => { store.set(key, value); },
    removeItem: (key: string) => { store.delete(key); },
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('DeathLink toasts from the session', { tags: ['critical'] }, () => {
  it('a room death that kills Link shows who died and why', async () => {
    const { core, lines, notices, bounce, stop } = await boot();
    await bounce('Drizztdourden_', CAUSE);
    expect(core.kills).toBe(1);
    expect(notices.map((notice) => notice.parts)).toEqual([
      [{ text: 'Drizztdourden_', tone: 'player' }, { text: ` died: ${CAUSE}` }],
    ]);
    expect(lines).toEqual(['Drizztdourden_ died: Shipwrecked by King Harkinian']);
    stop();
  });

  it('a room death while Link is already down says so, and kills nothing', async () => {
    const { core, lines, bounce, stop } = await boot();
    core.down = true;
    await bounce('Drizztdourden_', CAUSE);
    expect(core.kills).toBe(0);
    expect(lines).toEqual(['Drizztdourden_ died: Shipwrecked by King Harkinian (already down)']);
    stop();
  });

  it('our own death sent out shows once; the room-caused one and our echo show nothing', async () => {
    const { lines, core, bounce, stop } = await boot();
    core.die(0);
    await settle();
    expect(lines).toEqual(['Your death was sent to the room.']);
    await bounce('Link', 'Link died');
    await vi.advanceTimersByTimeAsync(6000);
    await bounce('Drizztdourden_', CAUSE);
    core.die(1);
    await settle();
    expect(lines).toEqual(['Your death was sent to the room.', 'Drizztdourden_ died: Shipwrecked by King Harkinian']);
    stop();
  });
});

describe('the toast line', { tags: ['critical'] }, () => {
  const received = (cause: string): DeathLinkNotice => ({ kind: 'received', source: 'Zelda', cause });

  const lineOf = (notice: DeathLinkNotice): string => {
    const { name, text } = deathLinkToastText(notice);
    return `${name}${text}`;
  };

  it('a cause that adds nothing reads as a plain line', () => {
    expect(['', '  ', 'Zelda', 'Zelda died', 'zelda died.'].map((cause) => lineOf(received(cause))))
      .toEqual(Array(5).fill('Zelda died, and took you along.'));
    expect(lineOf({ kind: 'dropped', source: 'Zelda', cause: '' })).toBe('Zelda died (already down)');
  });

  it('a cause that opens with the name is kept as its own sentence, the name drawn apart', () => {
    expect(deathLinkToastText(received('Zelda fell into a pit'))).toEqual({ name: 'Zelda', text: ' fell into a pit' });
  });

  it('the cause is shown on one line and cut to fit', () => {
    const line = deathLinkToastText(received(`was\n  ${'x'.repeat(200)}`)).text;
    expect(line.startsWith(' died: was x')).toBe(true);
    expect(line.endsWith('...')).toBe(true);
    expect(line.length).toBe(' died: '.length + MAX_CAUSE_LENGTH);
  });
});
