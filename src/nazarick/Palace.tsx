import { finish } from './finish';
import { useGLTF, Sparkles } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  Vector2,
  AdditiveBlending,
  CanvasTexture,
  Mesh,
  PointLight,
  PMREMGenerator,
  Group,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useCourt } from './store';

import { profiles, type Quality } from './quality';

function Falloff({
  ground = false,
  color,
  size,
}: {
  ground?: boolean;
  color: string;
  size: number;
}) {
  const map = useMemo(() => {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 128;
    const ctx = tile.getContext('2d')!;
    const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    glow.addColorStop(0, '#fff');
    glow.addColorStop(0.23, '#ffffff75');
    glow.addColorStop(1, '#ffffff00');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 128, 128);
    return new CanvasTexture(tile);
  }, []);
  useEffect(() => () => map.dispose(), [map]);
  if (ground)
    return (
      <mesh rotation-x={-Math.PI / 2} position-y={0.012}>
        <planeGeometry args={[size, size * 0.59]} />
        <meshBasicMaterial
          color={color}
          map={map}
          transparent
          depthWrite={false}
        />
      </mesh>
    );
  return (
    <sprite scale={[size, size, 1]}>
      <spriteMaterial
        color={color}
        map={map}
        transparent
        opacity={0.65}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </sprite>
  );
}

function Brazier({ x, z }: { x: number; z: number }) {
  const flame = useRef<Group>(null!);
  const light = useRef<PointLight>(null!);
  useFrame(({ clock }) => {
    const t = useCourt.getState().reduced ? 0 : clock.elapsedTime;
    const strength = 1 + 0.075 * Math.sin(t * 9 + x) + 0.04 * Math.sin(t * 19);
    flame.current.scale.y = strength;
    if (light.current) light.current.intensity = 6 * strength;
  });
  return (
    <group position={[x, 0, z]}>
      <mesh position-y={0.56}>
        <cylinderGeometry args={[0.066, 0.15, 1.12, 10]} />
        <meshStandardMaterial color="#765142" metalness={0.7} />
      </mesh>
      {[0.11, 0.94, 1.15].map((y) => (
        <mesh key={y} position-y={y}>
          <cylinderGeometry args={[0.24, 0.115, 0.16, 12]} />
          <meshStandardMaterial color="#e69e52" metalness={0.75} />
        </mesh>
      ))}
      <group ref={flame} position-y={1.23}>
        {[-2, -1, 0, 1, 2].map((i) => (
          <mesh
            key={i}
            position={[i * 0.054, 0.026, 0]}
            rotation-z={i * 0.185}
            scale={[0.076, 0.44 - 0.079 * Math.abs(i), 0.076]}
          >
            <latheGeometry
              args={[
                [
                  [0, 0],
                  [0.79, 0.01],
                  [1, 0.19],
                  [0.92, 0.3],
                  [0.67, 0.47],
                  [0.45, 0.6],
                  [0.21, 0.72],
                  [0, 1],
                ].map(([x, y]) => new Vector2(x, y)),
                10,
              ]}
            />
            <meshBasicMaterial
              color={i ? '#ff7010' : '#fff6a6'}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
      <group position={[0, 1.46, 0.08]}>
        <Falloff color="#ff7022" size={2.8} />
      </group>
      <pointLight ref={light} position-y={1.6} color="#ff903f" distance={4} />
    </group>
  );
}

function stainedGlass() {
  const surface = document.createElement('canvas');
  surface.width = surface.height = 512;
  const ctx = surface.getContext('2d')!;
  const paint = ctx.createLinearGradient(0, 0, 0, 512);
  paint.addColorStop(0, '#170f41');
  paint.addColorStop(0.29, '#5687ff');
  paint.addColorStop(0.54, '#cabffb');
  paint.addColorStop(0.77, '#426ccd');
  paint.addColorStop(1, '#291c50');
  ctx.fillStyle = paint;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 72; i++) {
    const y = (i * 37) % 512;
    const x = (i * 157) % 512;
    ctx.fillStyle = i % 3 ? '#81d5ff29' : '#40237c50';
    ctx.fill(new Path2D('M' + x + ' ' + y + ' l-92 -25 l92 -25 l92 25 Z'));
  }
  return new CanvasTexture(surface);
}

function WindowLight() {
  const veil = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    for (let x = 0; x < 256; x++) {
      const falloff = Math.sin((x * Math.PI) / 256) ** 2;
      const strength =
        falloff *
        (0.62 +
          0.23 * Math.cos(x * 0.14) +
          0.13 * Math.cos(0.34 * x) +
          0.02 * Math.sin(x * 4));
      const ray = ctx.createLinearGradient(0, 0, 0, 256);
      ray.addColorStop(0, 'transparent');
      ray.addColorStop(0.28, 'rgba(155,185,255,' + strength + ')');
      ray.addColorStop(1, 'transparent');
      ctx.fillStyle = ray;
      ctx.fillRect(x, 0, 1, 256);
    }
    return new CanvasTexture(canvas);
  }, []);
  useEffect(() => () => veil.dispose(), [veil]);
  return (
    <>
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 3.2, 4, 0.92]}
          rotation-z={side * -0.48}
        >
          <planeGeometry args={[3.4, 11]} />
          <meshBasicMaterial
            map={veil}
            transparent
            opacity={0.48}
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </mesh>
      ))}
    </>
  );
}

export function Palace({
  quality,
  gallery = false,
}: {
  quality: Quality;
  gallery?: boolean;
}) {
  const { scene } = useGLTF('/models/audience.glb');
  const renderer = useThree((state) => state.gl);
  const world = useThree((state) => state.scene);
  const reduced = useCourt((state) => state.reduced);
  const settings = profiles[quality];
  const distance = useThree((state) =>
    Math.max(14, (15.3 * state.size.height) / state.size.width + 1.7),
  );
  const glass = useMemo(stainedGlass, []);
  useEffect(() => () => glass.dispose(), [glass]);
  const architecture = useMemo(() => {
    const model = scene.clone();
    model.traverse((node) => {
      if (gallery && /Sunburst|Vault/.test(node.name)) node.visible = false;
      if (node instanceof Mesh) {
        node.receiveShadow = true;
        if (node.material.name === 'glass') {
          node.material.emissiveMap = glass;
          node.material.emissiveIntensity = 0.83;
          node.material.needsUpdate = true;
          node.material.color.set('#22294e');
        }
      }
    });
    finish(model);
    return model;
  }, [scene, glass, gallery]);
  useEffect(() => {
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(renderer);
    const env = generator.fromScene(room);
    world.environment = env.texture;
    world.environmentIntensity = 0.27;
    generator.dispose();
    room.dispose();
    return () => {
      world.environment = null;
      env.dispose();
    };
  }, [renderer, world]);
  if (gallery)
    return (
      <group position={[0, 0, -5.6]}>
        <primitive object={architecture} />
        <WindowLight />
      </group>
    );
  return (
    <>
      <primitive object={architecture} />
      <WindowLight />
      {[-2.62, 3.14].map((x) => (
        <group key={x} position={[x, 0, 3.6]}>
          <Falloff ground color="#050318" size={2.5} />
        </group>
      ))}
      <group position={[0, 3.86, -0.19]}>
        <Falloff color="#ba68ff" size={3.7} />
      </group>
      <directionalLight position={[1, 4, -5]} color="#849dff" intensity={4.6} />
      <pointLight
        position={[3.1, 2.4, 4.7]}
        intensity={1.25}
        distance={2.5}
        color="#72caff"
      />
      <pointLight
        position={[-2.5, 2.4, 4.7]}
        intensity={1.05}
        distance={2.5}
        color="#ffb881"
      />
      <color attach="background" args={['#131426']} />
      <fog attach="fog" args={['#171938', distance - 2, distance + 13]} />
      <hemisphereLight args={['#dae2ff', '#805f83', 0.65]} />
      <directionalLight
        key={quality}
        castShadow
        position={[-4, 8, 4]}
        intensity={1.27}
        color="#c6d9ff"
        shadow-mapSize={[settings.shadow, settings.shadow]}
        shadow-normalBias={0.018}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
      />
      <pointLight
        position={[0, 4.5, 2]}
        intensity={9}
        color="#ffdfae"
        distance={6}
      />
      <pointLight
        position={[0, 3, -1.7]}
        intensity={9}
        color="#a753ff"
        distance={5}
      />
      {[-1, 1].map((s) => (
        <Brazier key={s} x={s * 1.62} z={2.72} />
      ))}
      {!reduced && (
        <Sparkles
          count={settings.dust}
          size={3}
          speed={0.23}
          scale={[13, 6, 6]}
          position={[0, 3, 1]}
          color="#ffd998"
        />
      )}
    </>
  );
}
