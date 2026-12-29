/* @layer renderer-lib @kind logic */
const line: { send: ((text: string) => void) | null } = { send: null };

const say = (text: string): void => line.send?.(JSON.stringify([{ cmd: 'Say', text }]));

const listenTo = (send: (text: string) => void): void => {
  line.send = send;
};

const roomVoice = { say, listenTo };

export { roomVoice };
