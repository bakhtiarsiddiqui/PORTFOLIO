# Performance notes

The 1440×900 idle Throne Hall was sampled for roughly two seconds in headless Chrome. Timing uses browser requestAnimationFrame intervals. It reflects the tested configuration and idle shot.

| Renderer | Frames | Mean FPS | Median interval | 95th percentile |
| --- | ---: | ---: | ---: | ---: |
| ANGLE Metal on Apple M1 | 121 | 60.0 | 16.7 ms | 16.7 ms |
| SwiftShader software renderer | 6 | 3.0 | 249.9 ms | 950.0 ms |

The SwiftShader sample preceded the final content-only link update. Frame pacing can vary under software rendering. The M1 sample met the desktop target for this scene. Mobile viewport tests used emulation. No physical mobile GPU sample, sustained interaction trace or cross-browser benchmark was collected.

The final Vite production build emits an approximately 963 kB lazy-loaded world chunk (259 kB gzip) and reports its standard chunk-size warning. The scene limits DPR to 1.5, merges repeated arch segments, disposes generated textures, reduces visible particles on phones, and renders the Projects chamber on demand. The DOM routes stay usable if 3D initialization fails.

The browser suite defaults to SwiftShader. Set `NAZARICK_NATIVE_GPU=1` to use the browser's default renderer. The desktop test emits renderer and timing data.
