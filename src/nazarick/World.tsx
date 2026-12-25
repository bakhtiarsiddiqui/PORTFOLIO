import { member } from './court';
import { Palace } from './Palace';
import { profiles, type Quality } from './quality';
import { Suspense, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  BoxGeometry,
  CanvasTexture,
  MathUtils,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Actor } from './Actor';
import { useCourt } from './store';

type SceneProps = {
  pointer: { x: number; y: number };
  onImpact: () => void;
  onBannerSelect: (label?: string) => void;
  onBannerHover: (active: boolean) => void;
};
type Point = [number, number, number];
const bays = [-22, -15, -8, -1];

function Stone({
  position,
  size,
  color,
  metalness = 0,
}: {
  position: Point;
  size: Point;
  color: string;
  metalness?: number;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={0.53}
      />
    </mesh>
  );
}

function PointedArch({
  span,
  spring,
  rise,
  z,
  color,
}: {
  span: number;
  spring: number;
  rise: number;
  z: number;
  color: string;
}) {
  const ribs = useMemo(() => {
    const half = span / 2;
    const point = (t: number, side: number) =>
      new Vector3(
        side * half * t,
        spring + rise * (1 - 0.28 * t - 0.72 * t * t),
        z,
      );
    const blocks = [-1, 1].flatMap((side) =>
      Array.from({ length: 14 }, (_, index) => {
        const start = point(index / 14, side);
        const end = point((index + 1) / 14, side);
        const midpoint = start.clone().lerp(end, 0.5);
        return new BoxGeometry(start.distanceTo(end) + 0.09, 0.25, 0.43)
          .rotateZ(Math.atan2(end.y - start.y, end.x - start.x))
          .translate(midpoint.x, midpoint.y, midpoint.z);
      }),
    );
    const merged = mergeGeometries(blocks);
    blocks.forEach((block) => block.dispose());
    return merged;
  }, [span, spring, rise, z]);
  return (
    <mesh geometry={ribs}>
      <meshStandardMaterial color={color} metalness={0.34} roughness={0.52} />
    </mesh>
  );
}

function Pillar({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 3.9, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.75, 7.8, 10]} />
        <meshStandardMaterial color="#354052" roughness={0.65} />
      </mesh>
      <Stone position={[0, 0.3, 0]} size={[1.65, 0.6, 1.65]} color="#686275" />
      <Stone
        position={[0, 0.68, 0]}
        size={[1.36, 0.16, 1.36]}
        color="#977b55"
        metalness={0.52}
      />
      <Stone
        position={[0, 7.8, 0]}
        size={[1.5, 0.36, 1.5]}
        color="#766043"
        metalness={0.5}
      />
      <mesh position={[-Math.sign(x) * 0.57, 2.75, 0.22]}>
        <octahedronGeometry args={[0.16]} />
        <meshStandardMaterial
          color="#97c3ef"
          emissive="#476991"
          emissiveIntensity={1.7}
        />
      </mesh>
    </group>
  );
}

function MarbleFloor() {
  const texture = useMemo(() => {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 256;
    const context = tile.getContext('2d')!;
    context.fillStyle = '#252632';
    context.fillRect(0, 0, 256, 256);
    for (let vein = -3; vein < 12; vein++) {
      context.beginPath();
      context.strokeStyle = vein % 4 === 0 ? '#555162' : '#32313f';
      context.lineWidth = vein % 4 === 0 ? 1.15 : 0.5;
      for (let x = 0; x <= 256; x += 4) {
        const y =
          vein * 28 +
          x * 0.28 +
          Math.sin(x / 32 + vein) * 14 +
          Math.sin(x / 9) * 3;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }
    context.strokeStyle = '#13141c';
    context.strokeRect(0.5, 0.5, 255, 255);
    const map = new CanvasTexture(tile);
    map.wrapS = map.wrapT = RepeatWrapping;
    map.repeat.set(11, 20);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[34, 60]} />
      <meshStandardMaterial
        map={texture}
        bumpMap={texture}
        bumpScale={0.012}
        roughness={0.23}
        metalness={0.25}
      />
    </mesh>
  );
}

function Architecture({ chamber = false }: { chamber?: boolean }) {
  return (
    <>
      <color attach="background" args={['#101728']} />
      <fog attach="fog" args={['#101728', 14, 55]} />
      <hemisphereLight args={['#9daed5', '#312439', 1.5]} />
      <directionalLight
        position={[2, 11, 7]}
        target-position={[0, 0, -9]}
        intensity={2.35}
        color="#c0d2f5"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={13}
        shadow-camera-bottom={-13}
        shadow-normalBias={0.025}
      />
      <pointLight
        position={[0, 5.9, -10]}
        intensity={35}
        distance={17}
        color={chamber ? '#9bdfff' : '#ffce8c'}
      />
      <pointLight
        position={[5, 5, -2]}
        intensity={28}
        distance={16}
        color="#a3d9ff"
      />
      <MarbleFloor />
      <mesh
        position={[0, 0.015, 1]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[3.35, 40]} />
        <meshStandardMaterial
          color={chamber ? '#243c57' : '#48283e'}
          roughness={0.72}
        />
      </mesh>
      {[-1.69, 1.69].map((x) => (
        <Stone
          key={x}
          position={[x, 0.018, 1]}
          size={[0.035, 0.006, 40]}
          color="#9e7950"
        />
      ))}
      {bays.map((z) => (
        <group key={z}>
          <Pillar x={-7.6} z={z} />
          <Pillar x={7.6} z={z} />
          <PointedArch
            span={15.2}
            spring={7.9}
            rise={4.2}
            z={z}
            color="#72657e"
          />
        </group>
      ))}
      <Stone position={[0, 7.5, -25]} size={[31, 15, 0.6]} color="#262d42" />
      <PointedArch span={9} spring={4.5} rise={6} z={-24.6} color="#5e617c" />
      {[-4.5, 4.5].map((x) => (
        <Stone
          key={x}
          position={[x, 2.3, -24.6]}
          size={[0.25, 4.6, 0.4]}
          color="#616583"
        />
      ))}
    </>
  );
}

function SceneReady() {
  const report = useMemo(
    () => new URLSearchParams(location.search).has('profile'),
    [],
  );
  useFrame(({ gl, scene }) => {
    if (!report) return;
    const stats = gl.info;
    const head = scene.getObjectByName('sovereign')?.getObjectByName('Head');
    gl.domElement.dataset.metrics = JSON.stringify({
      calls: stats.render.calls,
      triangles: stats.render.triangles,
      textures: stats.memory.textures,
      geometries: stats.memory.geometries,
      programs: stats.programs?.length,
      yaw: head?.rotation.y,
      pitch: head?.rotation.x,
    });
  });
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    const court = useCourt.getState();
    const onLost = (event: Event) => {
      event.preventDefault();
      court.fail();
    };
    const onRestored = () => court.ready();
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    court.ready();
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
    };
  }, [canvas]);
  return null;
}

function Unavailable() {
  useEffect(() => {
    useCourt.getState().fail();
  }, []);
  return null;
}

const view = new URLSearchParams(window.location.search).get('view');
function CameraRig({ pointer }: Pick<SceneProps, 'pointer'>) {
  useFrame(({ camera, size }, delta) => {
    const reduced = useCourt.getState().reduced;
    const narrow = size.width < 680;

    if (view === 'throne' || view === 'wide' || view === 'warden') {
      const x = view === 'warden' ? 3.14 : 0;
      const height = view === 'wide' ? 4.1 : view === 'warden' ? 2.16 : 2.83;
      camera.position.set(
        x,
        height,
        view === 'wide' ? 16 : view === 'warden' ? 6.55 : 4,
      );
      camera.lookAt(x, height, 0);
      return;
    }
    camera.position.x = MathUtils.damp(
      camera.position.x,
      reduced ? 0 : pointer.x * 0.55,
      4,
      delta,
    );
    camera.position.y = MathUtils.damp(
      camera.position.y,
      2.9 + (reduced ? 0 : pointer.y * 0.3),
      4,
      delta,
    );
    camera.position.z = Math.max(14, (15.3 * size.height) / size.width + 1.7);
    camera.lookAt(0, narrow ? 2.3 : 2.45, 0);
  });
  return null;
}

const camera = { position: [0, 4.4, 9] as Point, fov: 43, near: 0.1, far: 110 };

export function ChamberScene() {
  return (
    <Canvas camera={camera} dpr={1} frameloop="demand" fallback={null}>
      <Architecture chamber />
      {[-3.5, 0, 3.5].map((x) => (
        <group key={x}>
          <Stone
            position={[x, 0.55, -12]}
            size={[1.65, 1.1, 1.65]}
            color="#65798e"
          />
          <mesh position={[x, 2, -12]} rotation={[0, 0.4, 0.1]}>
            <octahedronGeometry args={[0.58]} />
            <meshStandardMaterial color="#a8dfff" emissive="#3c688c" />
          </mesh>
        </group>
      ))}
    </Canvas>
  );
}

function Guardians(props: SceneProps) {
  const section = useCourt((state) => state.section);
  const left = member(section === 'Projects' ? 'About' : section);
  return (
    <>
      <Actor
        {...props}
        kind="guardian"
        label="Projects"
        position={[3.14, 0, 3.6]}
        scale={1.13}
      />
      <Suspense fallback={null}>
        <Actor
          {...props}
          key={left.model}
          kind="guardian"
          label={left.label}
          model={left.model}
          position={[-2.62, 0, 3.6]}
          scale={1.09}
        />
      </Suspense>
    </>
  );
}

export default function World({
  quality,
  ...props
}: SceneProps & { quality: Quality }) {
  return (
    <Canvas
      dpr={[1, profiles[quality].dpr]}
      shadows
      camera={{ position: [0, 2.9, 12], fov: 34 }}
      gl={{ antialias: true, alpha: false }}
      fallback={<Unavailable />}
    >
      <Suspense fallback={null}>
        <Palace quality={quality} />
        <MarbleFloor />
        <Actor {...props} kind="sovereign" position={[0, 1.05, 0]} />
        <Guardians {...props} />
        <CameraRig pointer={props.pointer} />
        <SceneReady />
      </Suspense>
    </Canvas>
  );
}
