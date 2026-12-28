/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { Translate } from '@app/hud-layout-editing/translate.type';
import type { OptionValue, RouteDef, RouteOption, ServerFault, RouteId, RouteSettings, ServerStatus, StreamViewsSettings } from '@rotp/stream-views';
import type { DisplayPad } from '@app/input-display';
import type { StreamRouteState } from '@app/compounds/StreamRouteRow';

type ServerPhase = 'off' | 'starting' | 'on' | 'error';

type SoundChoice = 'computer' | 'stream' | 'both';

type RouteGroupId = 'game' | 'hud' | 'trackers' | 'run';

interface RouteGroup {
  id: RouteGroupId;
  routes: readonly RouteId[];
}

interface RouteView {
  state: StreamRouteState;
  watchers: number;
}

interface NetworkLink {
  shown: string;
  text: string;
  refused: boolean;
}

interface RouteLinks {
  local: string | null;
  preview: string | null;
  network: readonly NetworkLink[];
}

interface StreamPartProps {
  model: StreamViewsModel;
}

interface RoutePartProps extends StreamPartProps {
  route: RouteDef;
}

interface RouteGroupListProps extends StreamPartProps {
  group: RouteGroup;
}

interface PreviewFacts {
  phase: ServerPhase;
  fault: ServerFault | null;
  sound: boolean;
  soundToStream: boolean;
  on: boolean;
}

interface ChoiceContext {
  t: Translate;
  layouts: readonly HudLayout[];
  pads: readonly DisplayPad[];
}

interface OptionControlProps {
  option: RouteOption;
  label: string;
  value: OptionValue;
  layouts: readonly HudLayout[];
  pads: readonly DisplayPad[];
  onChange: (value: OptionValue) => void;
}

interface RoutePreviewProps {
  route: RouteDef;
  name: string;
  src: string | null;
  note: string | null;
}

interface RouteAddressesProps {
  route: RouteDef;
  links: RouteLinks;
}

interface LinkInput {
  path: string;
  key: string;
  streamer: boolean;
}

type SoundSettings = Pick<StreamViewsSettings, 'sound' | 'keepLocalSound'>;

interface StreamViewsModel {
  settings: StreamViewsSettings;
  status: ServerStatus;
  phase: ServerPhase;
  streamer: boolean;
  selected: RouteDef | null;
  select: (id: RouteId) => void;
  toggle: () => void;
  retry: () => void;
  newKey: () => void;
  change: (patch: Partial<StreamViewsSettings>) => void;
  changeRoute: (id: RouteId, patch: Partial<RouteSettings>) => void;
}

export type { ChoiceContext, LinkInput, OptionControlProps, PreviewFacts, RouteAddressesProps, RoutePreviewProps, NetworkLink, RouteGroup, RouteGroupId, RouteLinks, RouteView, RouteGroupListProps, RoutePartProps, ServerPhase, SoundChoice, SoundSettings, StreamPartProps, StreamViewsModel };
