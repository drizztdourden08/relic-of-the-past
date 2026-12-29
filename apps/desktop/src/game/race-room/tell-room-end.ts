/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { formatRunTime } from '@rotp/run-record';
import { textOf } from '@app/shell/text-bridge';
import { useRunStore } from '@app/stores/run-store';
import { roomVoice } from './room-voice';

const tellRoomEnd = (): (() => void) =>
  useRunStore.subscribe(({ run }, { run: before }) => {
    if (run === null || before?.id !== run.id || before.status === run.status) return;
    if (run.status === 'finished') roomVoice.say(textOf(msg('race-lobby:room.said-finished', { time: formatRunTime(run.realMs) })));
    if (run.status === 'given-up') roomVoice.say(textOf(msg('race-lobby:room.said-forfeit')));
  });

export { tellRoomEnd };
