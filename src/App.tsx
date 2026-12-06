import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GlobeGhostLoader } from "./components/GhostLoaders";
import { DIRECTORY_HTML } from "./legacy/directoryMarkup";
import {
  initDirectory,
  type DirectoryController,
  type GlobeSyncPayload,
} from "./legacy/initDirectory";

const Globe3DDemo = lazy(() => import("./components/3d-globe-demo"));
const ScipGlobe3D = lazy(() =>
  import("./components/ScipGlobe3D").then((m) => ({ default: m.ScipGlobe3D })),
);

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
    return (
      <Suspense fallback={<GlobeGhostLoader fullscreen />}>
        <Globe3DDemo />
      </Suspense>
    );
  }

  return (
    <>
      <div ref={hostRef} />
      {globeMountEl && globeState.active
        ? createPortal(
            <Suspense fallback={<GlobeGhostLoader />}>
              <ScipGlobe3D
                suppliers={globeState.suppliers}
                countryMeta={globeState.countryMeta}
                onSelectSupplier={(id) => controllerRef.current?.selectSupplier(id)}
              />
            </Suspense>,
            globeMountEl,
          )
        : null}
    </>
  );
}
