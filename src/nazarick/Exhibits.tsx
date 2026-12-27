import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { Group, MathUtils } from 'three';
import { useCourt } from './store';

export type ExhibitProps = {
  model: string;
  active: number;
  select: (index: number) => void;
  ready: () => void;
  lite: boolean;
};
type Point = [number, number, number];
const gold = '#c79246';
function Block({
  p,
  size,
  color = gold,
}: {
  p: Point;
  size: Point;
  color?: string;
}) {
  return (
    <mesh position={p}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={color === gold ? 0.78 : 0.16}
        roughness={0.38}
      />
    </mesh>
  );
}
function Jewel({
  p,
  color,
  r = 0.24,
}: {
  p: Point;
  color: string;
  r?: number;
}) {
  return (
    <mesh position={p} scale-y={1.8}>
      <octahedronGeometry args={[r]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.48}
        metalness={0.38}
        roughness={0.18}
      />
    </mesh>
  );
}
function Circle({ radius, color = gold }: { radius: number; color?: string }) {
  return (
    <mesh>
      <torusGeometry args={[radius, 0.023, 6, 80]} />
      <meshStandardMaterial
        color={color}
        metalness={0.72}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}
function Book({ open, color }: { open: boolean; color: string }) {
  const hinge = useRef<Group>(null!);
  const reduced = useCourt((state) => state.reduced);
  const invalidate = useThree((s) => s.invalidate);
  useFrame((_, delta) => {
    const target = open ? -2.87 : 0;
    const pivot = hinge.current;
    pivot.rotation.y = reduced
      ? target
      : MathUtils.damp(pivot.rotation.y, target, 7, delta);
    if (Math.abs(target - pivot.rotation.y) > 0.002) invalidate();
  });
  return (
    <group rotation={[0.05, -0.21, -0.11]} position-x={open ? 0 : -0.53}>
      {[0, 1].map((i) => (
        <group key={i} ref={i ? hinge : undefined} position-z={i * 0.1}>
          <Block p={[0.56, 0, 0]} size={[1.15, 1.54, 0.09]} color="#541e3b" />
          <Block
            p={[0.56, 0, i ? -0.06 : 0.06]}
            size={[1.08, 1.44, 0.08]}
            color="#efcb90"
          />
          {[-1, 1].map((s) => (
            <Block
              key={s}
              p={[0.56, s * 0.69, 0.06]}
              size={[1.13, 0.04, 0.04]}
            />
          ))}
          {Array.from({ length: 9 }, (_, k) => (
            <Block
              key={k}
              p={[0.54, 0.45 - k * 0.11, i ? -0.11 : 0.11]}
              size={[k % 3 ? 0.74 : 0.5, 0.018, 0.014]}
              color="#784729"
            />
          ))}
          {i === 1 && (
            <group position={[0.56, 0, 0.07]}>
              <Circle radius={0.36} />
              <Jewel p={[0, 0, 0]} color={color} r={0.18} />
            </group>
          )}
        </group>
      ))}
    </group>
  );
}
function Artifact({
  model,
  i,
  lit,
  color,
}: {
  model: string;
  i: number;
  lit: boolean;
  color: string;
}) {
  if (model === 'consul') return <Book open={lit} color={color} />;
  if (model === 'duchess')
    return (
      <group>
        <Block p={[0, 0, 0]} size={[1.41, 1.91, 0.15]} />
        <Block p={[0, 0, 0.09]} size={[1.29, 1.79, 0.09]} color="#53112c" />
        <group position-z={0.16}>
          <Circle radius={0.52} />
        </group>
        {Array.from({ length: i + 1 }, (_, j) => (
          <Jewel
            key={j}
            p={[(j - i / 2) * 0.31, 0, 0.16]}
            r={0.14}
            color={color}
          />
        ))}
      </group>
    );
  if (model === 'herald')
    return (
      <group>
        {[1, 1.23, 1.29].map((r) => (
          <Circle key={r} radius={r} />
        ))}
        {Array.from({ length: 16 }, (_, j) => (
          <group rotation-z={(j * Math.PI) / 8} key={j}>
            <Jewel p={[0, 1.38, 0]} color={color} r={j % 2 ? 0.055 : 0.11} />
          </group>
        ))}
        {[-2, -1, 0, 1, 2].map((j) => (
          <group key={j} rotation-z={j * 0.36}>
            <Jewel p={[0, 0.29, 0]} r={0.19} color={color} />
          </group>
        ))}
        <Block p={[0, -0.17, 0]} size={[1.32, 0.12, 0.18]} />
        <Block p={[0, -0.37, 0]} size={[1.12, 0.08, 0.18]} />
      </group>
    );
  if (model === 'strategist')
    return (
      <group>
        <Circle radius={0.49} color={color} />
        <Jewel p={[0, 0, 0]} color={color} r={lit ? 0.34 : 0.21} />
      </group>
    );
  if (i === 0)
    return (
      <group rotation-z={-0.18}>
        <Block p={[0, 0, 0]} size={[1.08, 1.52, 0.06]} color="#f5d59a" />
        {[-1, 1].map((s) => (
          <mesh key={s} position-y={s * 0.73} rotation-z={1.57}>
            <cylinderGeometry args={[0.125, 0.125, 1.39, 18]} />
            <meshStandardMaterial color={gold} metalness={0.7} />
          </mesh>
        ))}
        {Array.from({ length: 7 }, (_, j) => (
          <Block
            key={j}
            p={[0, 0.42 - 0.14 * j, 0.046]}
            size={[j % 3 ? 0.76 : 0.53, 0.027, 0.02]}
            color="#854433"
          />
        ))}
      </group>
    );
  if (i === 1)
    return (
      <group rotation={[0.32, 0.56, 0]}>
        {Array.from({ length: 25 }, (_, j) => {
          const h = 0.3 + Math.pow(Math.sin(j * 8.97), 4) * 1.29;
          return (
            <Block
              key={j}
              p={[
                ((j % 5) - 2) * 0.32,
                h / 2 - 0.73,
                (Math.floor(j / 5) - 2) * 0.32,
              ]}
              size={[0.27, h, 0.27]}
              color={j % 3 ? color : '#28799d'}
            />
          );
        })}
      </group>
    );
  return (
    <group>
      <Circle radius={0.96} />
      {[-1, 0, 1].map((s) => (
        <Jewel
          key={s}
          p={[s * 0.59, s ? -0.17 : 0.15, 0]}
          r={s ? 0.26 : 0.44}
          color={color}
        />
      ))}
    </group>
  );
}
export function Exhibits({ model, active, select, ready, lite }: ExhibitProps) {
  const shown = useRef(false);
  const { camera, size } = useThree();
  const lab = model === 'strategist',
    seal = model === 'herald';
  const count = lab ? 6 : seal ? 1 : 3;
  const color = (
    {
      consul: '#ba91ff',
      warden: '#61d9ff',
      duchess: '#ff5067',
      strategist: '#ffad36',
      herald: '#ffdd83',
    } as Record<string, string>
  )[model];
  useFrame(() => {
    camera.position.set(
      0,
      3.05,
      Math.max(6.9, ((seal ? 5.8 : 12.7) * size.height) / size.width),
    );
    camera.lookAt(0, 2.13, 0);
    if (!shown.current) {
      shown.current = true;
      ready();
    }
  });
  return (
    <group>
      <pointLight
        position={[0, 4, 3]}
        color={color}
        intensity={21}
        distance={12}
      />
      <pointLight position={[-4, 3, 2]} color="#ffe5b8" intensity={18} />
      <pointLight position={[4, 3, 2]} color="#b3caff" intensity={19} />
      {!lite &&
        model === 'consul' &&
        [-1, 1].map((s) => (
          <group key={s} position={[s * 5.92, 2, -3]} rotation-y={-s * 0.48}>
            {Array.from({ length: 5 }, (_, k) => (
              <group key={k} position-y={k * 1.25 - 2}>
                <Block p={[0, 0, 0]} size={[3.4, 0.1, 0.69]} />
                {model === 'consul' ? (
                  Array.from({ length: 14 }, (_, j) => (
                    <Block
                      key={j}
                      p={[(j - 6.5) * 0.23, 0.51, 0]}
                      size={[0.2, 0.91 + 0.16 * Math.sin(j * 4 + k), 0.5]}
                      color={['#65223c', '#2c3154', '#73522f'][j % 3]}
                    />
                  ))
                ) : (
                  <Jewel p={[0, 0.62, 0]} color={color} />
                )}
              </group>
            ))}
          </group>
        ))}
      {lab && (
        <group position={[0, 2, 0]}>
          <group scale={[1.96, 0.62, 1]}>
            <Circle radius={1.85} />
          </group>
          <Jewel p={[0, 0, 0]} color={color} r={0.46} />
        </group>
      )}
      {Array.from({ length: count }, (_, i) => {
        const a = (Math.PI * i) / 3;
        const x = lab ? 3.58 * Math.cos(a) : seal ? 0 : (i - 1) * 3.22;
        const y = lab ? 2 + 1.33 * Math.sin(a) : 2.07;
        const lit = active === i;
        return (
          <group
            key={i}
            position-x={x}
            onClick={(e) => {
              e.stopPropagation();
              select(i);
            }}
          >
            {!lab &&
              [0.38, 0.77, 0.86].map((h, j) => (
                <mesh key={h} position-y={h}>
                  <cylinderGeometry
                    args={[
                      seal ? 2.19 : 1.03,
                      seal ? 2.24 : 1.13,
                      j ? 0.07 : 0.76,
                      32,
                    ]}
                  />
                  <meshStandardMaterial
                    color={j === 1 ? gold : '#31283d'}
                    metalness={0.58}
                    roughness={0.28}
                  />
                </mesh>
              ))}
            <group position-y={y} scale={lit ? 1.09 : 1}>
              <Artifact model={model} i={i} lit={lit} color={color} />
              {lit && (
                <pointLight
                  position={[0, 0, 1]}
                  color={color}
                  intensity={5}
                  distance={3}
                />
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}
