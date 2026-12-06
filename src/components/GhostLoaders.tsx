export function GlobeGhostLoader({ fullscreen = false }: { fullscreen?: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Carregando Globo 3D"
      className="ghost-globe-stage"
      style={{
        position: fullscreen ? "fixed" : "relative",
        inset: fullscreen ? 0 : undefined,
        width: "100%",
        height: fullscreen ? "100dvh" : "100%",
        background: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div className="ghost-globe-orb" aria-hidden="true">
        <div className="ghost-globe-ring ghost-globe-ring-a" />
        <div className="ghost-globe-ring ghost-globe-ring-b" />
        <div className="ghost-globe-core" />
        <span className="ghost-globe-pin" style={{ top: "24%", left: "34%", animationDelay: "0ms" }} />
        <span className="ghost-globe-pin" style={{ top: "48%", left: "66%", animationDelay: "280ms" }} />
        <span className="ghost-globe-pin" style={{ top: "64%", left: "42%", animationDelay: "560ms" }} />
        <span className="ghost-globe-pin" style={{ top: "36%", left: "58%", animationDelay: "840ms" }} />
      </div>

      <div className="ghost-globe-pill">
        <span className="ghost-dot" aria-hidden="true" />
        <span>Carregando Globo 3D…</span>
      </div>
    </div>
  );
}
