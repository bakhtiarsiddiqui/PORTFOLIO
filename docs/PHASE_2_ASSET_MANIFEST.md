# Asset register

| ID | Asset | Triangles | Bytes | Editable source | Runtime |
|---|---|---:|---:|---|---|
| CHR_00 | sovereign | 16,108 | 365,892 | assets-source/blender/characters/sovereign.blend | public/models/sovereign.glb |
| CHR_01 | consul | 12,764 | 331,208 | assets-source/blender/characters/consul.blend | public/models/consul.glb |
| CHR_02 | warden | 13,248 | 315,740 | assets-source/blender/characters/warden.blend | public/models/warden.glb |
| CHR_03 | strategist | 14,868 | 337,380 | assets-source/blender/characters/strategist.blend | public/models/strategist.glb |
| CHR_04 | duchess | 12,580 | 310,736 | assets-source/blender/characters/duchess.blend | public/models/duchess.glb |
| CHR_05 | herald | 13,208 | 313,196 | assets-source/blender/characters/herald.blend | public/models/herald.glb |
| ENV_00 | audience | 130,636 | 2,570,360 | assets-source/blender/environments/audience.blend | public/models/audience.glb |

All entries are new project-authored procedural works generated with Blender 5.3.1. Each is integrated. The six characters are development studies. No external character bases, images or licensed stock were imported. No separate public reuse license is granted here. See [provenance](../assets-source/licenses/PROVENANCE.md).

[Inventory](../assets-source/inventory.json) records exact material names, clip names, joint counts and sizes. Each GLB uses intrinsic UVs and PBR factors with shared runtime textures. The GLBs contain no external image references. The runtime uses 256×256 marble, weave, chased metal and stone maps, 128×128 radial falloff and 256×300 pennant artwork. Meshes were joined in Blender, deduplicated, welded, pruned and encoded with EXT_meshopt_compression. The two original Phase 1 models retain their separate manifest.
