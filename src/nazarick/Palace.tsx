import { finish } from './finish';
import { useGLTF, Sparkles } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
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
        {[-1, 0, 1].map((i) => (
          <mesh key={i} position={[i * 0.084, 0.1, 0]} rotation-z={i * 0.3}>
            <octahedronGeometry args={[0.11]} />
            <meshBasicMaterial color={i ? '#ff9d3c' : '#fffacc'} />
          </mesh>
        ))}
        <mesh position-y={0.19} scale={[0.052, 0.24, 0.052]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color="#ffe496" />
        </mesh>
      </group>
      <group position={[0, 1.46, 0.08]}>
        <Falloff color="#ff9136" size={2.2} />
      </group>
      <pointLight ref={light} position-y={1.6} color="#ff903f" distance={4} />
    </group>
  );
}

export function Palace({ quality }: { quality: Quality }) {
  const { scene } = useGLTF('/models/audience.glb');
  const renderer = useThree((state) => state.gl);
  const world = useThree((state) => state.scene);
  const reduced = useCourt((state) => state.reduced);
  const settings = profiles[quality];
  const distance = useThree((state) =>
    Math.max(14, (15.3 * state.size.height) / state.size.width + 1.7),
  );
  const architecture = useMemo(() => {
    const model = scene.clone();
    model.traverse((node) => {
      if (node instanceof Mesh) {
        node.receiveShadow = true;
        if (node.material.name === 'glass') {
          node.material.emissiveIntensity = 0.35;
          node.material.color.set('#22294e');
        }
      }
    });
    finish(model);
    return model;
  }, [scene]);
  useEffect(() => {
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(renderer);
    const env = generator.fromScene(room);
    world.environment = env.texture;
    world.environmentIntensity = 0.58;
    generator.dispose();
    room.dispose();
    return () => {
      world.environment = null;
      env.dispose();
    };
  }, [renderer, world]);
  return (
    <>
      <primitive object={architecture} />
      {[-2.62, 3.14].map((x) => (
        <group key={x} position={[x, 0, 3.6]}>
          <Falloff ground color="#050318" size={2.5} />
        </group>
      ))}
      <group position={[0, 3.86, -0.19]}>
        <Falloff color="#aa65ff" size={2.9} />
      </group>
      <color attach="background" args={['#131426']} />
      <fog attach="fog" args={['#24233b', distance - 2, distance + 18]} />
      <hemisphereLight args={['#dae2ff', '#805f83', 0.65]} />
      <directionalLight
        key={quality}
        castShadow
        position={[-4, 8, 4]}
        intensity={1.85}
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
        intensity={14}
        color="#ffdfae"
        distance={6}
      />
      <pointLight
        position={[0, 3, -1.7]}
        intensity={14}
        color="#a753ff"
        distance={5}
      />
      {[-1, 1].map((s) => (
        <Brazier key={s} x={s * 1.62} z={2.72} />
      ))}
      {!reduced && (
        <Sparkles
          count={settings.dust}
          size={2}
          speed={0.23}
          scale={[13, 6, 6]}
          position={[0, 3, 1]}
          color="#ffd998"
        />
      )}
    </>
  );
}
