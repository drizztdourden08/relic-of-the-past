/* @layer renderer-app @kind logic */
import { boxAddress } from './box-address';
import { BOX_SANDBOX } from './box.constants';
import type { BoxCall, BoxLine, FromBox } from './box.type';
import type { AppBox, AppBoxInput } from './open-app-box.type';
import { firstLine } from './first-line';
import { openLine } from './open-line';
import { watchPulse } from './watch-pulse';

const errorText = (error: unknown): string => (error instanceof Error ? error.message : String(error));

const openAppBox = ({ modId, boot, answer, onStop, onFault }: AppBoxInput): AppBox => {
  const frame = document.createElement('iframe');
  let line: BoxLine | null = null;

  const pulse = watchPulse(() => line?.tell({ kind: 'ping' }), () => { close(); onStop({ kind: 'silent' }); });

  const close = (): void => {
    pulse.stop();
    line?.close();
    line = null;
    frame.remove();
  };

  const reply = async ({ id, method, args }: BoxCall): Promise<void> => {
    try {
      const value = await answer(method, args);
      line?.tell({ kind: 'answer', id, value });
    } catch (error) {
      line?.tell({ kind: 'answer', id, error: errorText(error) });
    }
  };

  const fault = (detail: string, atStart: boolean): void => {
    onFault(detail);
    if (!atStart) return;
    close();
    onStop({ kind: 'fault', detail: firstLine(detail) });
  };

  const hear = (message: FromBox): void => {
    pulse.heard();
    if ('method' in message) void reply(message);
    else if ('fault' in message) fault(message.fault, message.atStart);
  };

  frame.setAttribute('sandbox', BOX_SANDBOX);
  frame.hidden = true;
  frame.src = boxAddress(modId);
  frame.addEventListener('load', () => { line = openLine(frame, boot, hear); }, { once: true });
  document.body.append(frame);
  return { tell: (note) => line?.tell(note), close };
};

export { openAppBox };
