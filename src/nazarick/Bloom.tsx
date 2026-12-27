import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { HalfFloatType, Vector2, WebGLRenderTarget } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

// Keep the sharp scene at native DPR and downsample only the glow pyramid.
class SoftBloom extends UnrealBloomPass {
  override setSize(width: number, height: number) {
    const scale = Math.min(0.65, 960 / Math.max(width, height));
    super.setSize(
      Math.max(2, Math.round(width * scale)),
      Math.max(2, Math.round(height * scale)),
    );
  }
}
export function Bloom() {
  const { gl, camera, scene, size, viewport } = useThree();
  const pipeline = useRef<EffectComposer | null>(null);
  useEffect(() => {
    if (!gl.extensions.has('EXT_color_buffer_float')) return;
    const target = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      samples: 2,
    });
    const composer = new EffectComposer(gl, target);
    const glow = new SoftBloom(new Vector2(64, 64), 0.29, 0.32, 1.03);
    const output = new OutputPass();
    const render = new RenderPass(scene, camera);
    composer.addPass(render);
    composer.addPass(glow);
    composer.addPass(output);
    pipeline.current = composer;
    return () => {
      pipeline.current = null;
      glow.dispose();
      render.dispose();
      output.dispose();
      composer.dispose();
    };
  }, [gl, camera, scene]);
  useEffect(() => {
    pipeline.current?.setPixelRatio(viewport.dpr);
    pipeline.current?.setSize(size.width, size.height);
  }, [size.width, size.height, viewport.dpr]);
  useFrame((_, delta) => {
    if (pipeline.current) pipeline.current.render(delta);
    else gl.render(scene, camera);
  }, 1);
  return null;
}
