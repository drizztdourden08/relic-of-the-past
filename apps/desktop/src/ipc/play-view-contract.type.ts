/* @layer shared-types @kind types */
interface PlayViewRequest {
  name: string;
  rect: { x: number; y: number; width: number; height: number };
  viewportWidth: number;
  width: number;
  height: number;
}

interface PlayViewShot {
  path: string;
  data: string;
}

interface PlayViewInvokeContract {
  'playView:capture': (request: PlayViewRequest) => Promise<PlayViewShot>;
}

export type { PlayViewInvokeContract, PlayViewRequest, PlayViewShot };
