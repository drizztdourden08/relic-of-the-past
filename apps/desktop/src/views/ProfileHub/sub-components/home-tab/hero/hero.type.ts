/* @layer renderer-components @kind types */
interface HeroFact {
  label: string;
  value: string;
  title?: string;
  mono?: boolean;
  capitalize?: boolean;
}

interface HeroLastSave {
  name: string;
  timestamp: number;
  screenshotUrl: string | null;
  busy: boolean;
  onLoad: () => void;
}

interface HeroProgressFile {
  slot: number;
  name: string | null;
  taken: number;
  available: number;
  left: number;
  total: number;
}

interface HeroToolsProps {
  canRevealFolder: boolean;
  onOpenFolder: () => void;
  onImportSram: () => void;
}

export type { HeroFact, HeroLastSave, HeroProgressFile, HeroToolsProps };
