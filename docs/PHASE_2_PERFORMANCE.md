# Performance sample
Chrome 159.0.8154.113 on macOS used ANGLE Metal on Apple M1. The 1440×900 default desktop shot averaged 60.00 FPS across 180 requestAnimationFrame intervals. The reciprocal of the 99th percentile interval was 59.52 FPS. This short idle sample does not establish sustained combat, transition or mobile performance.

The renderer reported 100 draws, 173,412 triangles, 98 geometries, 34 textures and 12 shader programs in the sampled frame. Navigation to the first instrumented scene frame took 1,596 ms on local preview, including navigation, loading, decoding and setup. Isolated shader compilation time, GPU memory in bytes and mobile GPU performance are unverified. Use /?profile to inspect the WebGL canvas data-metrics attribute.

Four GLBs totaling 3,583,200 bytes loaded for the opening view. The other guardians are fetched as needed and cached through useGLTF. Full GLB size dropped from 9,209,280 to 4,544,512 bytes. The lazy world JS chunk is 974 kB minified, 263 kB gzip. Vite issues a size warning.
