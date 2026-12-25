# Lighting and surface response
The R3F renderer uses its ACES filmic default with antialiasing, a single shadow-casting moon key, hemisphere fill, a warm throne key, violet backlight and two modulated practical lights. RoomEnvironment supplies filtered reflections. Camera-relative fog prevents portrait framing from obscuring the throne. Flame halos use additive sprites. Reduced motion freezes lights and removes dust.

LITE, BALANCED and ULTRA set maximum pixel ratios of 1, 1.35 and 2, shadow resolutions of 512, 1024 and 2048, and 24, 84 and 160 dust motes. The menu exposes manual selection. Smaller displays and devices reporting four or fewer cores start on LITE. Geometry is shared at all settings. Per-mesh LODs and baked occlusion remain open.
