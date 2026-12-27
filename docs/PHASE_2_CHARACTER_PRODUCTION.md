# Character production
Run from the project root with a Python 3.13 environment and bpy 5.3.1 installed. Run all export steps together because compression replaces the raw GLBs.

```sh
python3 assets-source/forge.py
python3 assets-source/cast.py 0 1 2 3 4 5
npm install --prefix assets-source
node assets-source/optimize.mjs
npm test
```

Blender uses Z up and faces the bodies toward negative Y. Export uses Y up with the audience on positive Z. The bind pose is seated for the monarch. Each character uses one armature with separate paired limb, digit-group and eye controls. Connected costume pieces use rigid vertex groups. The winged Consul has two extra feather pivots. NLA tracks are muted in the editable file to isolate the rest pose. Solo an action for animation review.

The Sovereign has a jeweled circlet, white hair, layered black breastplate and articulated hands. The Consul wears ivory with paired black wings. The Warden has a split visor, crystal spikes and luminous chevrons. The Strategist wears round gold spectacles and amber lapels. The Duchess uses tiered skirts, crimson hair and a coronet. The Herald has a plume and gilded visor. [Front, side and back studies](../assets-source/concepts) show bind poses. These renders support design review. Independent painted concepts and professional skinning remain outstanding.

The second pass uses assets-source/regalia.py for lofted faces, swept locks, layered breastplates, segmented visors, sabatons and gloves. The Sovereign has a shortened mantle to fit the seat. The Consul has three overlapping feather layers per wing. The Warden's split mask has rear lamellar plates. The unlettered turnaround panels receive the section emblems at runtime. The panel is fixed at its edges with interior displacement limited to 0.013 scene units.
