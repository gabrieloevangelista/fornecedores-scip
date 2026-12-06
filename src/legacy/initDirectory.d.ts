export interface ScipSupplier {
  id: string;
  empresa: string;
  pais: string;
  continente?: string;
  cidade?: string;
  produto?: string;
  classificacao?: string;
  lat?: number;
  lng?: number;
  favorito?: boolean;
}

export interface CountryMetaEntry {
  iso: string;
  ddi: string;
  icon: string;
  lat?: number;
  lng?: number;
  zoom?: boolean;
}

export interface GlobeSyncPayload {
  active: boolean;
  suppliers: ScipSupplier[];
  countryMeta: Record<string, CountryMetaEntry>;
}

export interface DirectoryController {
  selectSupplier: (id: string) => void;
}

export function initDirectory(callbacks: {
  onGlobeState: (payload: GlobeSyncPayload) => void;
}): DirectoryController;
