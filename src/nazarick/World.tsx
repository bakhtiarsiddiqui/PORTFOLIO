import { Exhibits, type ExhibitProps } from './Exhibits';
import { Bloom } from './Bloom';
import { MarbleFloor } from './Marble';
import { member } from './court';
import { Palace } from './Palace';
import { profiles, type Quality } from './quality';
import { Suspense, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { BoxGeometry, MathUtils, Vector3 } from 'three';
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
  const info = useThree((state) => state.gl.info);
  useEffect(() => {
    if (!report) return;
    const previous = info.autoReset;
    info.autoReset = false;
    return () => {
      info.autoReset = previous;
      info.reset();
    };
  }, [info, report]);
  // Snapshot the complete previous frame before Drei renders its reflection.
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
    stats.reset();
  }, -100);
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

    if (view === 'floor') {
      camera.position.set(1.15, 1.62, 15.1);
      camera.lookAt(0, 1.36, 2);
      return;
    }
    if (view === 'throne' || view === 'wide' || view === 'warden') {
      const x = view === 'warden' ? 3.14 : 0;
      const height = view === 'wide' ? 2.82 : view === 'warden' ? 2.29 : 2.83;
      camera.position.set(
        x,
        height,
        view === 'wide' ? 17 : view === 'warden' ? 7.28 : 4,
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
    camera.lookAt(0, narrow ? 2.3 : 2.29, 0);
  });
  return null;
}

const camera = { position: [0, 4.4, 9] as Point, fov: 43, near: 0.1, far: 110 };

export function ChamberScene(props: ExhibitProps) {
  return (
    <Canvas
      camera={camera}
      dpr={props.lite ? 1 : [1, 1.5]}
      frameloop="demand"
      fallback={null}
    >
      {props.lite ? (
        <Architecture chamber />
      ) : (
        <>
          <color attach="background" args={['#101326']} />
          <fog attach="fog" args={['#100e24', 9, 28]} />
          <hemisphereLight args={['#c4d2ff', '#845b72', 0.88]} />
          <directionalLight position={[-3, 5, 1]} intensity={1.42} />
          <MarbleFloor />
          <Palace gallery quality="BALANCED" />
          <Bloom />
        </>
      )}
      <Exhibits {...props} />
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
        <MarbleFloor quality={quality} />
        <Actor {...props} kind="sovereign" position={[0, 1.05, 0]} />
        <Guardians {...props} />
        <CameraRig pointer={props.pointer} />
        <SceneReady />
        {quality !== 'LITE' && <Bloom />}
      </Suspense>
    </Canvas>
  );
}
