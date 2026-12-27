# Asset register

| ID | Asset | Triangles | Bytes | Editable source | Runtime |
|---|---|---:|---:|---|---|
| CHR_00 | sovereign | 65,456 | 1,079,776 | assets-source/blender/characters/sovereign.blend | public/models/sovereign.glb |
| CHR_01 | consul | 68,080 | 1,121,528 | assets-source/blender/characters/consul.blend | public/models/consul.glb |
| CHR_02 | warden | 44,496 | 789,956 | assets-source/blender/characters/warden.blend | public/models/warden.glb |
| CHR_03 | strategist | 38,576 | 685,664 | assets-source/blender/characters/strategist.blend | public/models/strategist.glb |
| CHR_04 | duchess | 51,912 | 892,376 | assets-source/blender/characters/duchess.blend | public/models/duchess.glb |
| CHR_05 | herald | 41,944 | 740,040 | assets-source/blender/characters/herald.blend | public/models/herald.glb |
| ENV_00 | audience | 144,064 | 2,890,204 | assets-source/blender/environments/audience.blend | public/models/audience.glb |

All entries are new project-authored procedural works generated with Blender 5.3.1. Each is integrated. The six characters are development studies. No external character bases, images or licensed stock were imported. No separate public reuse license is granted here. See [provenance](../assets-source/licenses/PROVENANCE.md).

[Inventory](../assets-source/inventory.json) records exact material names, clip names, joint counts and sizes. Each GLB uses intrinsic UVs and PBR factors with shared runtime textures. The GLBs contain no external image references. The runtime uses 512×512 marble and stained glass, 256×256 weave, chased metal, stone and shaft maps, 128×128 radial falloff and 768×900 pennant artwork. Meshes were joined in Blender, deduplicated, welded, pruned and encoded with EXT_meshopt_compression. The two original Phase 1 models retain their separate manifest.
