/* @layer renderer-components @kind types */
type StreamRouteState = 'off' | 'starting' | 'ready' | 'watched' | 'error';

interface StreamRouteRowProps {
  name: string;
  path: string;
  state: StreamRouteState;
  stateLabel: string;
  switchLabel: string;
  on: boolean;
  selected?: boolean;
  locked?: boolean;
  onSelect: () => void;
  onToggle: (on: boolean) => void;
}

export type { StreamRouteRowProps, StreamRouteState };
