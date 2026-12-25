# Character animation

Both supplied model files load as GLB 2.0 using Drei. They have a six-joint skeleton with a root, spine, neck, head, banner arm and banner grip. Mesh primitives carry joint and weight attributes and inverse-bind matrices. The runtime clones the skeleton before creating actions so Back navigation starts with independent bones. The original source GLBs use rigid vertex weights and three proxy materials.

The Sovereign's idle clip keys Neck, leaving Head free for a damped local quaternion offset. The neck offset layers over the mixer's idle pose. Yaw is split 14° at Head and 4° at Neck. Procedural pitch is split 8° and 2°, plus the authored idle breathing pose. Pointer coordinates use the hall's bounding box and recenter on exit. Selection and reduced motion suppress gaze. The proxy has no eye joints, face controls or seated clip.

The Warden crossfades arm actions and clamps the raise's final pose before switching to the authored hold clip. Exit blends to the supplied reset. The slam clip runs for 480 ms and keys its impact at 240 ms. The frame callback observes the mixer time and initiates the transition once. Reduced motion skips the slam choreography and uses a short crossfade.

Vitest loads both GLBs with Three.js and checks real skin weights and bone names. It samples the mixer and measures a 67° Warden arm change from the raised pose to impact and a 4° Sovereign idle neck change, then checks procedural gaze limits.
