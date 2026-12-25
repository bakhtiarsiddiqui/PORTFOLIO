# Phase 1 architecture

`src/main.tsx` starts React 19 and BrowserRouter. `src/nazarick/App.tsx` owns routes, semantic controls, the optional audio session and the GSAP handoff. `src/nazarick/content.ts` holds the project catalog. The Vercel rewrite serves the SPA entry for direct requests.

| URL | Experience |
| --- | --- |
| `/` | Throne Hall with the Sovereign and Frost Warden |
| `/projects` | Hall of Conquests with a decorative WebGL scene and HTML project details |
| `/portfolio` | Original React portfolio, including its existing content and controls |

The original JSX application and its entry point are retained. Nazarick lazy-loads the original app or the Three.js scene as needed. Direct portfolio navigation remains available when WebGL or GLB loading fails.

`World.tsx` owns rendering, materials, lights and the damped camera. `Actor.tsx` owns GLB instances, mixers and skeletal behavior. `store.ts` holds interaction state. Pointer coordinates and bone transforms update outside React state. `BannerSeal.tsx` attaches a generated cloth graphic to the Warden's grip so the label moves with the skin.

React Three Fiber disposes declarative scene objects on unmount. Generated textures are disposed explicitly. The two small GLBs remain cached for Back navigation and are cloned per mount with SkeletonUtils. The public project links were verified against GitHub repository metadata. InfraImpact details remain available in the chamber. Its source repository is private.
