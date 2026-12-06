import { useMemo, useState } from "react";
import { Globe3D, type Globe3DConfig, type GlobeMarker } from "./ui/3d-globe";
import type { CountryMetaEntry, ScipSupplier } from "../legacy/initDirectory";

interface ScipGlobe3DProps {
  suppliers: ScipSupplier[];
  countryMeta: Record<string, CountryMetaEntry>;
  onSelectSupplier: (id: string) => void;
}

interface ScipMarker extends GlobeMarker {
  supplierId: string;
}

const FALLBACK_ICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#2563eb"/><circle cx="16" cy="16" r="6" fill="#ffffff"/></svg>',
  );

const GLOBE_CONFIG: Globe3DConfig = {
  atmosphereColor: "#4da6ff",
  atmosphereIntensity: 1.2,
  showAtmosphere: true,
  bumpScale: 5,
  autoRotateSpeed: 0.3,
  enableZoom: true,
  minDistance: 3.4,
  maxDistance: 12,
  markerSize: 0.055,
};

export function ScipGlobe3D({
  suppliers,
  countryMeta,
  onSelectSupplier,
}: ScipGlobe3DProps) {
  const [hovered, setHovered] = useState<GlobeMarker | null>(null);

  const markers = useMemo<ScipMarker[]>(() => {
    const placed: Array<{ lat: number; lng: number }> = [];
    const list: ScipMarker[] = [];

    for (const s of suppliers) {
      const meta = countryMeta[s.pais];
      let lat = typeof s.lat === "number" ? s.lat : meta?.lat;
      let lng = typeof s.lng === "number" ? s.lng : meta?.lng;
      if (typeof lat !== "number" || typeof lng !== "number") continue;

      let overlap = 0;
      for (const o of placed) {
        if (Math.hypot(lat - o.lat, lng - o.lng) < 1.2) overlap++;
      }
      if (overlap > 0) {
        const ang = overlap * 2.39996;
        const rad = 0.85 + overlap * 0.45;
        lat = Math.max(-82, Math.min(82, lat + Math.sin(ang) * rad));
        lng = lng + Math.cos(ang) * rad;
      }
      placed.push({ lat, lng });

      list.push({
        supplierId: s.id,
        lat,
        lng,
        src: meta?.icon || FALLBACK_ICON,
        label: `${s.empresa} — ${s.cidade || s.pais}`,
        size: s.favorito ? 0.068 : 0.052,
      });
    }
    return list;
  }, [suppliers, countryMeta]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#0a0a0a" }}>
      <Globe3D
        className="scip-globe3d-canvas"
        markers={markers}
        config={GLOBE_CONFIG}
        onMarkerHover={setHovered}
        onMarkerClick={(m) => {
          const sm = m as ScipMarker;
          if (sm.supplierId) onSelectSupplier(sm.supplierId);
        }}
      />
      <p
        aria-live="polite"
        style={{
          position: "absolute",
          left: "50%",
          bottom: "56px",
          transform: "translateX(-50%)",
          margin: 0,
          padding: "6px 14px",
          border: "1px solid rgb(255 255 255 / 0.14)",
          borderRadius: "9999px",
          background: "rgb(10 10 10 / 0.72)",
          backdropFilter: "blur(12px)",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          fontSize: "13px",
          lineHeight: "20px",
          color: hovered ? "#f8fafc" : "#a3a3a3",
          whiteSpace: "nowrap",
          maxWidth: "calc(100% - 2rem)",
          overflow: "hidden",
          textOverflow: "ellipsis",
          pointerEvents: "none",
          zIndex: 15,
        }}
      >
        {hovered
          ? hovered.label
          : `Globo 3D · ${markers.length} fábricas · Arraste para girar ou clique numa bandeira`}
      </p>
    </div>
  );
}
