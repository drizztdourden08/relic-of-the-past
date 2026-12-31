/* @layer renderer-app @kind logic */
import type { ArchipelagoSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { LINE_LOST } from './room-seed.constants';
import { replaySlot } from './replay-slot';
import type { KeptGreeting } from './room-seed.type';

const commandsOf = (text: string): string[] => (JSON.parse(text) as { cmd: string }[]).map(({ cmd }) => cmd);

const speak = (act: () => void): void => {
  replaySlot.isSpeaking = true;
  try {
    act();
  } finally {
    replaySlot.isSpeaking = false;
  }
};

/** Answers a session with the greeting of the last connection, then drops the line like a server that went away. */
const replaySocket = ({ roomInfo, connected, scouts }: KeptGreeting): ArchipelagoSocket => {
  let isOpen = true;
  let hear: (text: string) => void = () => undefined;
  let lose: (code: number) => void = () => undefined;
  const later = (act: () => void): void => {
    setTimeout(() => {
      if (isOpen) speak(act);
    }, 0);
  };
  const drop = (): void => later(() => {
    isOpen = false;
    lose(LINE_LOST);
  });
  const answer = (cmd: string): void => {
    if (cmd === 'Connect') later(() => hear(connected));
    else if (cmd === 'LocationScouts') {
      later(() => hear(scouts));
      drop();
    } else if (cmd === 'GetDataPackage') drop();
  };
  return {
    send: (text) => commandsOf(text).forEach(answer),
    close: () => {
      isOpen = false;
    },
    onOpen: (listener) => {
      later(listener);
      later(() => hear(roomInfo));
    },
    onMessage: (listener) => {
      hear = listener;
    },
    onClose: (listener) => {
      lose = listener;
    },
  };
};

export { replaySocket };
