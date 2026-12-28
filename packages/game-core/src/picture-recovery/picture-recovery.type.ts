/* @layer bridge-wasm @kind types */
interface PictureRecoveryHost {
  rebuild: () => void;
  onFailed: () => void;
}

interface PictureRecovery {
  lost: () => void;
  reload: () => void;
  stop: () => void;
}

export type { PictureRecovery, PictureRecoveryHost };
