/* @layer renderer-components @kind types */
import type { ModFinding, PackAbout, PackResult } from '@rotp/mods';

interface PackForm {
  name: string;
  version: string;
  changes: string;
  pictureName: string;
  picture?: PackAbout['picture'];
}

interface ModPackProps {
  onBack: () => void;
}

interface PackSourceProps {
  chosen: string;
  onMod: (id: string) => void;
  onFolder: (files: File[]) => void;
}

interface PackFieldsProps {
  form: PackForm;
  onChange: (part: Partial<PackForm>) => void;
  onPicture: () => void;
}

interface PackFindingsProps {
  findings: readonly ModFinding[];
}

type Packed = PackResult | null;

export type { ModPackProps, Packed, PackFieldsProps, PackFindingsProps, PackForm, PackSourceProps };
