/* @layer renderer-components @kind types */
interface PackUseProps {
  packId: string;
  profileName: string | null;
  busy: boolean;
  onSwitchOff: () => Promise<void>;
}

export type { PackUseProps };
