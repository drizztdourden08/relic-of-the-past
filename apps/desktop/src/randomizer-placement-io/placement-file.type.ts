/* @layer renderer-lib @kind types */
interface PlacementFile {
  readonly schema?: string;
  readonly stamp?: { readonly placementSchema?: string };
  readonly [field: string]: unknown;
}

export type { PlacementFile };
