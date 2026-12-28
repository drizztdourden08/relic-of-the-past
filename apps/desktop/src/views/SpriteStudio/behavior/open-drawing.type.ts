/* @layer renderer-components @kind types */
type MayLeave = () => Promise<boolean>;

type OpenDrawing = {
  name: string;
  dirty: boolean;
  save: () => Promise<boolean>;
  hold: (mayLeave: MayLeave | null) => void;
};

export type { MayLeave, OpenDrawing };
