import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { AnimationMixer, LoopOnce, MathUtils, SkinnedMesh } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { gazeAngles } from '../src/nazarick/gaze';
import { impactTime } from '../src/nazarick/store';

async function asset(name: string) {
  const data = await readFile(new URL(`../public/models/${name}_proxy.glb`, import.meta.url));
  return new GLTFLoader().parseAsync(Uint8Array.from(data).buffer, '');
}

describe('packaged rigs', () => {
  it.each(['sovereign', 'frost_warden'])('%s has skin weights and a live six-joint skeleton', async name => {
    const { scene } = await asset(name);
    let skins = 0;
    scene.traverse(node => {
      if (!(node instanceof SkinnedMesh)) return;
      skins++;
      expect(node.skeleton.bones.map(bone => bone.name)).toEqual(['Root', 'Spine', 'Neck', 'Head', 'BannerArm', 'BannerGrip']);
      expect(node.geometry.attributes.skinWeight.count).toBe(node.geometry.attributes.position.count);
    });
    expect(skins).toBeGreaterThan(0);
  });

  it('moves the actual Warden arm at the authored impact marker', async () => {
    const { scene, animations } = await asset('frost_warden');
    const slap = animations.find(clip => clip.name === 'banner_slam')!;
    const mixer = new AnimationMixer(scene);
    const arm = scene.getObjectByName('BannerArm')!;
    mixer.clipAction(slap).setLoop(LoopOnce, 1).play();
    mixer.setTime(0);
    const raised = arm.quaternion.clone();
    mixer.setTime(impactTime);
    expect(MathUtils.radToDeg(raised.angleTo(arm.quaternion))).toBeCloseTo(67, 2);
  });

  it('applies the Sovereign idle on the neck and leaves the head available for gaze', async () => {
    const { scene, animations } = await asset('sovereign');
    const mixer = new AnimationMixer(scene);
    const neck = scene.getObjectByName('Neck')!;
    const head = scene.getObjectByName('Head')!;
    mixer.clipAction(animations.find(clip => clip.name === 'idle')!).play();
    mixer.setTime(0);
    const initial = neck.quaternion.clone();
    const headBind = head.quaternion.clone();
    mixer.setTime(.9);
    expect(MathUtils.radToDeg(initial.angleTo(neck.quaternion))).toBeCloseTo(4, 2);
    expect(head.quaternion.equals(headBind)).toBe(true);
    const right = gazeAngles(20, 20);
    const left = gazeAngles(-20, -20);
    expect(MathUtils.radToDeg(right.headYaw + right.neckYaw)).toBeCloseTo(18);
    expect(MathUtils.radToDeg(left.headPitch + left.neckPitch)).toBeCloseTo(10);
    expect(Object.values(gazeAngles(0, 0)).every(value => value === 0)).toBe(true);
  });
});
