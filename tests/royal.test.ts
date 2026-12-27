import { readFile } from 'node:fs/promises';
import { expect, it } from 'vitest';
import { AnimationMixer, LoopOnce, SkinnedMesh, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import inventory from '../assets-source/inventory.json';
import { impactTime } from '../src/nazarick/store';

it.each(inventory)(
  'validates $name runtime export and bindings',
  async (asset) => {
    const bytes = await readFile(asset.path);
    expect(bytes.byteLength).toBe(asset.bytes);
    const { scene, animations } = await new GLTFLoader()
      .setMeshoptDecoder(MeshoptDecoder)
      .parseAsync(Uint8Array.from(bytes).buffer, '');
    expect(animations.map((a) => a.name)).toEqual(asset.clips);
    if (!asset.joints) return;
    let count = 0;
    scene.traverse((node) => {
      if (!(node instanceof SkinnedMesh)) return;
      count++;
      expect(node.skeleton.bones.length).toBe(asset.joints);
      expect(node.geometry.attributes.uv.count).toBe(
        node.geometry.attributes.position.count,
      );
    });
    expect(count).toBeGreaterThan(0);
    const mixer = new AnimationMixer(scene);
    const play = (name: string, time: number) => {
      mixer.stopAllAction();
      mixer
        .clipAction(animations.find((a) => a.name === name)!)
        .reset()
        .setLoop(LoopOnce, 1)
        .play();
      mixer.setTime(time);
      scene.updateMatrixWorld(true);
    };
    play('blink', 3.27);
    expect(scene.getObjectByName('Eye1')!.scale.y).toBeLessThan(0.2);
    if (asset.name === 'sovereign') {
      const knee = scene
        .getObjectByName('Shin1')!
        .getWorldPosition(new Vector3());
      expect(knee.z).toBeGreaterThan(0.6);
      expect(knee.y).toBeCloseTo(0.842, 2);
      const wrist = scene.getObjectByName('Hand1')!;
      for (const name of ['command', 'greeting']) {
        const duration = animations.find(
          (clip) => clip.name === name,
        )!.duration;
        let peak = 0;
        for (let i = 0; i < 50; i++) {
          play(name, (duration * i) / 50);
          const y = wrist.getWorldPosition(new Vector3()).y;
          expect(y).toBeGreaterThan(1.27);
          peak = Math.max(peak, y);
        }
        expect(peak).toBeGreaterThan(1.54);
      }
      return;
    }
    const grip = scene.getObjectByName('BannerGrip')!;
    const height = () => grip.getWorldPosition(new Vector3()).y;
    for (const clip of animations.filter((clip) =>
      clip.name.startsWith('banner_'),
    )) {
      for (let i = 0; i < 50; i++) {
        play(clip.name, (clip.duration * i) / 50);
        expect(height() - 1.477).toBeGreaterThanOrEqual(0);
        expect(
          new Vector3(0, 1, 0).transformDirection(grip.matrixWorld).y,
        ).toBeGreaterThan(0.999);
      }
    }
    play('banner_hold', 0.35);
    const raised = height();
    play('banner_slam', impactTime);
    expect(raised - height()).toBeGreaterThan(0.2);
    play('banner_reset', 0.499);
    expect(height()).toBeCloseTo(1.497, 2);
  },
);
