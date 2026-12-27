# Court and chambers review

The owner accepted the Phase 2 art direction and later approved the local production-build preview. No merge or production deployment was requested. See ARCHITECTURE.md for routing and controls.

## Phase 3

The Consul uses a dark feather sweep, the Strategist a rotating glyph wheel, the Warden a radial frost fracture, the Duchess a crimson petal veil and the Herald a gilded seal. Each exported slam has distinct anticipation timing and rebound while preserving impact at 0.24 seconds. The masks use animated SVG and CSS with GSAP. They preserve the live 3D scene during the action. A short dissolve accompanies return. Press Escape before navigation to cancel or use Skip transition to enter immediately.

## Phase 4

The five destinations share the palace architecture and use room-specific 3D exhibits. Their HTML remains accessible without WebGL. The profile, interests, chronology and contact details derive from Hero.jsx, Metrics.jsx, Skills.jsx and Contact.jsx. The portfolio lists education and two certifications, with no verified internship dates. The laboratory uses Core CS in place of an unsupported DevOps claim. The project catalog uses the existing content.ts entries. The public profile, SandeshVani and Chargeback Sentinel GitHub pages returned HTTP 200. InfraImpact returned 404 without credentials and has no public source link. No personal LinkedIn URL or downloadable résumé was available. The original direct page identifies its LinkedIn destination as the service homepage. The new contact room uses an email request. No message was sent.

## Phase 5

Audio remains opt-in for each fresh page session. Chrome instrumentation reported zero connected sources before enabling, nonzero samples on four effect paths after activation, and closed contexts after mute. This measured Web Audio output nodes rather than physical speakers. The motion and quality controls survive navigation and reload. Reduced motion skips the gateway sequence and freezes hair, particles and flame variation.

## Phase 6

The production preview used an isolated clean dependency install with the changed files synchronized from the feature checkout. Run npm ci, npm run build, npm run lint, npm test and npm run test:browser. Set NAZARICK_NATIVE_GPU=1 and NAZARICK_CHROME to the local Chrome executable for native GPU sampling. Set NAZARICK_RECORD=1 with Playwright FFmpeg installed for videos.

| Check | Result |
|---|---|
| Chrome 159, Apple M1 Metal | Desktop, tablet and phone-sized layouts. Keyboard, touch emulation, interruption, direct links, reload, preferences, fallback and history covered |
| Playwright WebKit 27.2 | 390 × 844, rendered throne, reduced-motion touch to Projects and rapid Back to throne. One history entry added |
| Firefox 162 | Launch blocked before page load by profile-folder failure including a persistent profile retry |
| Safari, physical mobile and spoken screen reader | Unverified. Native Safari remote automation was disabled |
| Accessibility | axe-core reported no violations on eight rendered routes after fixes. Inspected accessibility-tree snapshots for headings, names, landmarks and reading order. Keyboard tests cover focus, Enter, Escape and history. This is not a live VoiceOver audit |
| Links | Ten internal routes returned 200. Every scanned fragment matched one element. Mail actions were inspected without sending |
| Geometry | Seven GLBs total 8,201,672 bytes, opening four total 5,882,352 bytes. All sources and exports below 5 MB individually |
| Bundle | Lazy World chunk 1,018.36 kB minified, 275.09 kB gzip. Vite reports a size warning |

A Chrome trace covers the throne, banner and Projects handoff. One 180-interval idle run averaged 30 FPS at both viewports. A repeat with a blank-page control measured 60 FPS on the control and the 1440×900 and 390×844 scenes. The repeat had p99 intervals of 16.8 ms, 275 and 140 draw calls respectively. No sustained device-wide frame-rate guarantee follows from these short samples. Two browser tests exceeded their timeouts during a long interruption. The complete rerun passed. WebKit initially missed rapid history traversal. Synchronous reduced-motion routing fixed the observed case.

## Rollback

Preserve the candidate branch. For a local comparison use a separate worktree at aac228d for the accepted Phase 2 build, or 816d8cd46facc9b92bfb56699d5838c6d26eb71a for Phase 1. Install the locked dependencies there, build and run the navigation tests. For a shared branch rollback, revert the subsequent feature commits in reverse chronological order on a review branch. Verify the direct portfolio and WebGL fallback before any separately authorized promotion. Do not rewrite published history.

Final checks passed with 15 Vitest cases, 17 recorded Chrome browser cases, a TypeScript production build and lint. The final recorded desktop sample averaged 56.03 FPS with a 16.7 ms median and 33.3 ms p95 interval. The final axe and internal-link scans were repeated after the touch routing fix. The generic LinkedIn homepage returned HTTP 200. The release evidence includes browser videos, chamber stills, accessibility snapshots, a Chrome trace and test output.
