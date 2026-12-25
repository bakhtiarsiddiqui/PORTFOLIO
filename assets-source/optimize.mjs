import { NodeIO, Logger } from '@gltf-transform/core';
import { dedup, prune, weld } from '@gltf-transform/functions';
import { writeFileSync, statSync } from 'node:fs';
import { EXTMeshoptCompression } from '@gltf-transform/extensions';
import { MeshoptEncoder } from 'meshoptimizer';
await MeshoptEncoder.ready;
const io = new NodeIO()
  .registerExtensions([EXTMeshoptCompression])
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
  .setLogger(new Logger(Logger.Verbosity.ERROR));
const inventory = [];
for (const [index, name] of [
  'sovereign',
  'consul',
  'warden',
  'strategist',
  'duchess',
  'herald',
  'audience',
].entries()) {
  const path = 'public/models/' + name + '.glb';
  const doc = await io.read(path);
  const root = doc.getRoot();
  const before = statSync(path).size;
  // Blender samples every joint. Retain only authored channels so actions can layer.
  for (const action of root.listAnimations()) {
    const allowed = {
      idle: [
        'Spine:scale',
        'Cloak:rotation',
        'Wing1:rotation',
        'Wing-1:rotation',
      ],
      blink: ['Eye1:scale', 'Eye-1:scale'],
      greeting: ['Forearm1:rotation', 'Digits1:rotation'],
      command: ['Shoulder1:rotation', 'Hand1:rotation'],
      attention: [
        'Neck:rotation',
        'Shoulder1:rotation',
        'Forearm1:rotation',
        'Hand1:rotation',
      ],
    }[action.getName()] ?? [
      'Shoulder-1:rotation',
      'Forearm-1:rotation',
      'Forearm-1:translation',
    ];
    for (const channel of action.listChannels()) {
      if (
        !allowed.includes(
          channel.getTargetNode().getName() + ':' + channel.getTargetPath(),
        )
      ) {
        const sampler = channel.getSampler();
        channel.dispose();
        if (!action.listChannels().some((c) => c.getSampler() === sampler))
          sampler.dispose();
      }
    }
    if (!action.listChannels().length) throw Error(action.getName());
  }
  await doc.transform(dedup(), weld(), prune({ keepAttributes: true }));
  doc
    .createExtension(EXTMeshoptCompression)
    .setRequired(true)
    .setEncoderOptions({
      method: EXTMeshoptCompression.EncoderMethod.QUANTIZE,
    });
  await io.write(path, doc);
  const primitives = root.listMeshes().flatMap((mesh) => mesh.listPrimitives());
  if (primitives.some((p) => !p.getAttribute('TEXCOORD_0') || !p.getMaterial()))
    throw Error(name);
  inventory.push({
    id: index === 6 ? 'ENV_00' : 'CHR_0' + index,
    name,
    path,
    source:
      'assets-source/blender/' +
      (index === 6 ? 'environments' : 'characters') +
      '/' +
      name +
      '.blend',
    before,
    bytes: statSync(path).size,
    triangles: primitives.reduce(
      (sum, p) => sum + p.getIndices().getCount() / 3,
      0,
    ),
    materials: root.listMaterials().map((x) => x.getName()),
    joints: root.listSkins()[0]?.listJoints().length,
    clips: root.listAnimations().map((a) => a.getName()),
  });
}
writeFileSync(
  'assets-source/inventory.json',
  JSON.stringify(inventory, null, 2) + '\n',
);
