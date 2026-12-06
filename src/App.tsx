import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Globe3DDemo from "./components/3d-globe-demo";
import { ScipGlobe3D } from "./components/ScipGlobe3D";
import { DIRECTORY_HTML } from "./legacy/directoryMarkup";
import {
  initDirectory,
  type DirectoryController,
  type GlobeSyncPayload,
} from "./legacy/initDirectory";

function isStandaloneGlobeRoute() {
  return window.location.pathname === "/globo" || window.location.hash === "#globo";
}

export default function App() {
  const [standaloneGlobe, setStandaloneGlobe] = useState(isStandaloneGlobeRoute);
  const hostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<DirectoryController | null>(null);
  const initializedRef = useRef(false);
  const [globeMountEl, setGlobeMountEl] = useState<HTMLElement | null>(null);
  const [globeState, setGlobeState] = useState<GlobeSyncPayload>({
    active: false,
    suppliers: [],
    countryMeta: {},
  });

  useEffect(() => {
    const onHashOrPop = () => setStandaloneGlobe(isStandaloneGlobeRoute());
    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);
    return () => {
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("globe-demo-mode", standaloneGlobe);
    if (standaloneGlobe) {
      document.body.classList.remove("mode-list", "mode-map");
      return;
    }
    const host = hostRef.current;
    if (!host || initializedRef.current) return;
    initializedRef.current = true;
    host.innerHTML = DIRECTORY_HTML;
    setGlobeMountEl(host.querySelector<HTMLElement>("#globe3d-mount"));
    controllerRef.current = initDirectory({
      onGlobeState: (payload) => setGlobeState(payload),
    });
  }, [standaloneGlobe]);

  if (standaloneGlobe) {
    return <Globe3DDemo />;
  }

  return (
    <>
      <div ref={hostRef} />
      {globeMountEl && globeState.active
        ? createPortal(
            <ScipGlobe3D
              suppliers={globeState.suppliers}
              countryMeta={globeState.countryMeta}
              onSelectSupplier={(id) => controllerRef.current?.selectSupplier(id)}
            />,
            globeMountEl,
          )
        : null}
    </>
  );
}
