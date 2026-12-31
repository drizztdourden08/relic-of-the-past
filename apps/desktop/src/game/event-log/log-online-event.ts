/* @layer bridge-wasm @kind logic */
import { englishText } from '@drizztdourden08/brock-randomizer';
import type { ClientEvent } from '@drizztdourden08/brock-randomizer/archipelago';
import { AP_LOCATION_NAMES } from '@rotp/randomizer';
import { wasmGetFramesRun } from '@rotp/game-core';
import type { EventLogEntry } from '@app/ipc';
import { replaySlot } from '../room-seed/replay-slot';
import { appendEvent } from './append-event';

const entryOfEvent = (event: ClientEvent): EventLogEntry | null => {
  switch (event.type) {
    case 'connected':
      return { t: 'connected', slot: event.slotName, server: event.url };
    case 'disconnected':
      return { t: 'disconnected', reason: englishText(event.reason) };
    case 'location-checked': {
      const { locationId: id } = event;
      return { t: 'location-checked', id, name: AP_LOCATION_NAMES[id] ?? `location ${id}`, frame: wasmGetFramesRun() };
    }
    case 'item-received': {
      const { item, own } = event;
      return { t: 'item-received', id: item.item, name: item.itemName, from: item.senderName, self: own, frame: wasmGetFramesRun() };
    }
    case 'notice':
    case 'death-link':
      return null;
  }
};

const logOnlineEvent = (event: ClientEvent): void => {
  if (replaySlot.isSpeaking) return;
  const entry = entryOfEvent(event);
  if (entry !== null) appendEvent(entry);
};

export { logOnlineEvent };
