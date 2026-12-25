import { Suspense, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { BoxGeometry, CanvasTexture, MathUtils, RepeatWrapping, SRGBColorSpace, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Actor } from './Actor';
import { useCourt } from './store';

type SceneProps = {
  pointer: { x: number; y: number };
  onImpact: () => void;
  onBannerSelect: () => void;
  onBannerHover: (active: boolean) => void;
};
type Point = [number, number, number];
const bays = [-22, -15, -8, -1];

function Stone({ position, size, color, metalness = 0 }: {
  position: Point; size: Point; color: string; metalness?: number;
}) {
  return <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={size} /><meshStandardMaterial color={color} metalness={metalness} roughness={.53} />
  </mesh>;
}

function PointedArch({ span, spring, rise, z, color }: {
  span: number; spring: number; rise: number; z: number; color: string;
}) {
  const ribs = useMemo(() => {
    const half = span / 2;
    const point = (t: number, side: number) =>
      new Vector3(side * half * t, spring + rise * (1 - .28 * t - .72 * t * t), z);
    const blocks = [-1, 1].flatMap(side => Array.from({ length: 14 }, (_, index) => {
      const start = point(index / 14, side);
      const end = point((index + 1) / 14, side);
      const midpoint = start.clone().lerp(end, .5);
      return new BoxGeometry(start.distanceTo(end) + .09, .25, .43)
        .rotateZ(Math.atan2(end.y - start.y, end.x - start.x))
        .translate(midpoint.x, midpoint.y, midpoint.z);
    }));
    const merged = mergeGeometries(blocks);
    blocks.forEach(block => block.dispose());
    return merged;
  }, [span, spring, rise, z]);
  return <mesh geometry={ribs}><meshStandardMaterial color={color} metalness={.34} roughness={.52} /></mesh>;
}

function Pillar({ x, z }: { x: number; z: number }) {
  return <group position={[x, 0, z]}>
    <mesh position={[0, 3.9, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[.55, .75, 7.8, 10]} /><meshStandardMaterial color="#354052" roughness={.65} />
    </mesh>
    <Stone position={[0, .3, 0]} size={[1.65, .6, 1.65]} color="#686275" />
    <Stone position={[0, .68, 0]} size={[1.36, .16, 1.36]} color="#977b55" metalness={.52} />
    <Stone position={[0, 7.8, 0]} size={[1.5, .36, 1.5]} color="#766043" metalness={.5} />
    <mesh position={[-Math.sign(x) * .57, 2.75, .22]}>
      <octahedronGeometry args={[.16]} /><meshStandardMaterial color="#97c3ef" emissive="#476991" emissiveIntensity={1.7} />
    </mesh>
  </group>;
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
      context.lineWidth = vein % 4 === 0 ? 1.15 : .5;
      for (let x = 0; x <= 256; x += 4) {
        const y = vein * 28 + x * .28 + Math.sin(x / 32 + vein) * 14 + Math.sin(x / 9) * 3;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }
    context.strokeStyle = '#13141c';
    context.strokeRect(.5, .5, 255, 255);
    const map = new CanvasTexture(tile);
    map.wrapS = map.wrapT = RepeatWrapping;
    map.repeat.set(11, 20);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[34, 60]} /><meshStandardMaterial map={texture} roughness={.35} metalness={.25} />
  </mesh>;
}

function Throne(props: SceneProps) {
  return <group position={[0, 0, -14]}>
    <Stone position={[0, .19, .65]} size={[6.5, .38, 6.2]} color="#333141" />
    <Stone position={[0, .45, .1]} size={[5.8, .3, 5.4]} color="#3f3847" />
    <Stone position={[0, .77, -.6]} size={[5.2, .35, 4.3]} color="#4a4057" />
    <Stone position={[0, 2.9, -1.95]} size={[2.9, 3.9, .55]} color="#4b354d" />
    <Stone position={[0, 1.24, -1.17]} size={[2.35, .55, 1.7]} color="#977047" metalness={.55} />
    {[-1.35, 1.35].map(x => <Stone key={x} position={[x, 3.04, -1.75]} size={[.18, 4.1, .35]} color="#bb945b" metalness={.58} />)}
    <PointedArch span={3} spring={4.85} rise={1.2} z={-1.77} color="#bb945b" />
    <mesh position={[0, 5.04, -1.48]}><octahedronGeometry args={[.33]} />
      <meshStandardMaterial color="#b39cff" emissive="#4d3477" emissiveIntensity={1.8} />
    </mesh>
    <Actor {...props} kind="sovereign" position={[0, 1.6, -.8]} scale={1.32} />
  </group>;
}

function Architecture({ chamber = false }: { chamber?: boolean }) {
  return <>
    <color attach="background" args={['#101728']} />
    <fog attach="fog" args={['#101728', 14, 55]} />
    <hemisphereLight args={['#9daed5', '#312439', 1.5]} />
    <directionalLight position={[2, 11, 7]} target-position={[0, 0, -9]} intensity={2.35} color="#c0d2f5"
      castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-13} shadow-camera-right={13}
      shadow-camera-top={13} shadow-camera-bottom={-13} shadow-normalBias={.025} />
    <pointLight position={[0, 5.9, -10]} intensity={35} distance={17} color={chamber ? '#9bdfff' : '#ffce8c'} />
    <pointLight position={[5, 5, -2]} intensity={28} distance={16} color="#a3d9ff" />
    <MarbleFloor />
    <mesh position={[0, .015, 1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[3.35, 40]} /><meshStandardMaterial color={chamber ? '#243c57' : '#48283e'} roughness={.72} />
    </mesh>
    {[-1.69, 1.69].map(x => <Stone key={x} position={[x, .018, 1]} size={[.035, .006, 40]} color="#9e7950" />)}
    {bays.map(z => <group key={z}>
      <Pillar x={-7.6} z={z} /><Pillar x={7.6} z={z} />
      <PointedArch span={15.2} spring={7.9} rise={4.2} z={z} color="#72657e" />
    </group>)}
    <Stone position={[0, 7.5, -25]} size={[31, 15, .6]} color="#262d42" />
    <PointedArch span={9} spring={4.5} rise={6} z={-24.6} color="#5e617c" />
    {[-4.5, 4.5].map(x => <Stone key={x} position={[x, 2.3, -24.6]} size={[.25, 4.6, .4]} color="#616583" />)}
  </>;
}

function SceneReady() {
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => {
    const court = useCourt.getState();
    const onLost = (event: Event) => { event.preventDefault(); court.fail(); };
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
  useEffect(() => { useCourt.getState().fail(); }, []);
  return null;
}

function CameraRig({ pointer }: Pick<SceneProps, 'pointer'>) {
  useFrame(({ camera, size }, delta) => {
    const reduced = useCourt.getState().reduced;
    const narrow = size.width < 680;
    camera.position.x = MathUtils.damp(camera.position.x, reduced ? 0 : pointer.x * .55, 4, delta);
    camera.position.y = MathUtils.damp(camera.position.y, 4.4 + (reduced ? 0 : pointer.y * .3), 4, delta);
    camera.position.z = narrow ? 16 : 9;
    camera.lookAt(narrow ? 1.4 : 0, narrow ? 3.7 : 3.3, -13);
  });
  return null;
}

const camera = { position: [0, 4.4, 9] as Point, fov: 43, near: .1, far: 110 };

export function ChamberScene() {
  return <Canvas camera={camera} dpr={1} frameloop="demand" fallback={null}>
    <Architecture chamber />
    {[-3.5, 0, 3.5].map(x => <group key={x}>
      <Stone position={[x, .55, -12]} size={[1.65, 1.1, 1.65]} color="#65798e" />
      <mesh position={[x, 2, -12]} rotation={[0, .4, .1]}>
        <octahedronGeometry args={[.58]} /><meshStandardMaterial color="#a8dfff" emissive="#3c688c" />
      </mesh>
    </group>)}
  </Canvas>;
}

function Warden(props: SceneProps) {
  const narrow = useThree(state => state.size.width < 680);
  return <Actor {...props} kind="guardian" position={narrow ? [3.65, .15, -5.2] : [4.65, .15, -5.2]}
    scale={narrow ? 1.32 : 1.6} />;
}

export default function World(props: SceneProps) {
  return <Canvas dpr={[1, 1.5]} shadows camera={camera}
    gl={{ antialias: true, alpha: false }} fallback={<Unavailable />}>
    <Suspense fallback={null}>
      <Architecture />
      <Throne {...props} />
      <Warden {...props} />
      <CameraRig pointer={props.pointer} />
      <SceneReady />
    </Suspense>
  </Canvas>;
}
