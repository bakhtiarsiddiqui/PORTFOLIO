# Production preview measurements

Chrome 159.0.8154.113 on macOS, ANGLE Metal on Apple M1. Each run sampled 180 requestAnimationFrame intervals after a 1.2 second warmup on local preview. The 390 px viewport uses desktop hardware. Readiness includes navigation, asset decoding and renderer initialization up to the first metrics attribute.

| Viewport | Profile | Ready ms | Mean FPS | p99 interval ms | Draws | Submitted triangles | Textures | Geometries | Programs |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1440×900 | BALANCED | 1213 | 60.00 | 16.8 | 275 | 828877 | 53 | 120 | 23 |
| 390×844 | LITE | 1087 | 60.00 | 16.8 | 140 | 504236 | 35 | 118 | 13 |

The p99 interval corresponds to 59.52 FPS. The /?profile canvas data-metrics sample accumulates the previous complete frame, including shadow, mirror, blur and output passes. Repeated submissions count each time. Older single-pass counters are not comparable. Isolated shader compilation, texture memory in bytes and sustained physical mobile performance remain unmeasured.

The opening four GLBs total 5,881,464 bytes. Meshopt reduced all seven from 17,709,544 to 8,199,544 bytes. Remaining characters load on demand. Vite warns about the lazy World bundle at 1,011.03 kB minified and 272.51 kB gzip.
