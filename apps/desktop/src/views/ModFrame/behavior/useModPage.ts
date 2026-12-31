/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import { nav, sendWidgetAction, useWidgetSlice } from '@drizztdourden08/brock-react';
import { log } from '@app/log-bus';
import { bootOf } from '@app/mods/box/boot-of';
import type { BoxLine, FromBox } from '@app/mods/box/box.type';
import { openLine } from '@app/mods/box/open-line';
import { watchPulse } from '@app/mods/box/watch-pulse';
import { MOD_PAGE_ACTION, MOD_SENT_SLICE } from '@app/mods/run/mod-relay.constants';
import { modPageId } from '@app/mods/run/mod-page-id';
import { stopFor } from '@app/mods/run/stop-for';
import type { ModFrameProps } from '../ModFrame.type';

const useModPage = ({ mod, page }: ModFrameProps) => {
  const frame = useRef<HTMLIFrameElement>(null);
  const line = useRef<BoxLine | null>(null);
  const sent = useWidgetSlice<Readonly<Record<string, unknown>>>(MOD_SENT_SLICE)?.[modPageId(mod.id, page.id)];
  const latest = useRef(sent);

  const hear = useCallback((message: FromBox) => {
    if ('ready' in message) line.current?.tell({ kind: 'page', page: page.id, value: latest.current });
    else if ('sent' in message) sendWidgetAction(MOD_PAGE_ACTION, { modId: mod.id, page: page.id, value: message.sent });
    else if ('escape' in message) nav.escape();
    else if ('fault' in message) log.app(`[${mod.id}] ${page.script}: ${message.fault}`, 'error');
  }, [mod.id, page.id, page.script]);

  const connect = useCallback(() => {
    line.current?.close();
    if (frame.current === null) return;
    const pulse = watchPulse(() => line.current?.tell({ kind: 'ping' }), () => stopFor(mod.id, { kind: 'silent' }));
    const opened = openLine(frame.current, bootOf(mod, 'page', mod.pages[page.id] ?? ''), (message) => {
      pulse.heard();
      hear(message);
    });
    line.current = { tell: opened.tell, close: () => { pulse.stop(); opened.close(); } };
  }, [mod, page.id, hear]);

  useEffect(() => {
    latest.current = sent;
    line.current?.tell({ kind: 'page', page: page.id, value: sent });
  }, [sent, page.id]);

  useEffect(() => () => line.current?.close(), []);

  return { frame, connect };
};

export { useModPage };
