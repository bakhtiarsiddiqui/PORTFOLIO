import { MeshReflectorMaterial } from '@react-three/drei';
import { useMemo, useEffect } from 'react';
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';
import type { Quality } from './quality';

function slab() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const context = canvas.getContext('2d')!;
  const image = context.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const u = (x * Math.PI) / 256,
        v = (y * Math.PI) / 256;
      const fold =
        Math.sin(u * 3 + Math.sin(2 * v)) +
        0.3 * Math.cos(7 * u - 4 * v) +
        0.084 * Math.cos(23 * u + Math.sin(19 * v)) +
        0.021 * Math.sin(72 * u + 37 * v);
      const wave = Math.abs(Math.sin(2 * v + u + fold));
      const seam = x < 2 || y < 2;
      const vein = 108 * Math.exp(-wave * 83) + 24 * Math.exp(-wave * 9);
      const l = seam ? 7 : 29 + 4 * fold + vein;
      image.data.set([l, l + 2, l + 8, 255], (512 * y + x) * 4);
    }
  }
  context.putImageData(image, 0, 0);
  const map = new CanvasTexture(canvas);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.repeat.set(10, 18);
  map.anisotropy = 8;
  map.colorSpace = SRGBColorSpace;
  return map;
}

export function MarbleFloor({ quality = 'LITE' }: { quality?: Quality }) {
  const texture = useMemo(slab, []);
  useEffect(() => () => texture.dispose(), [texture]);
  const finish = {
    map: texture,
    bumpMap: texture,
    bumpScale: 0.006,
    roughness: quality === 'LITE' ? 0.64 : 0.46,
    metalness: 0.33,
    envMapIntensity: 0.22,
  };
  return (
    <>
      <group position={[0, 0.007, 6.65]} rotation-x={-Math.PI / 2}>
        {[1.86, 2.26, 2.36, 3.28].map((r, i) => (
          <mesh key={r}>
            <ringGeometry args={[r, r + (i === 1 ? 0.06 : 0.022), 128]} />
            <meshStandardMaterial
              color="#c89345"
              metalness={0.68}
              roughness={0.36}
            />
          </mesh>
        ))}
        {[4, 6].map((n) => (
          <mesh key={n} rotation-z={n === 4 ? 0 : Math.PI / 6}>
            <ringGeometry args={[2.19, 2.22, n]} />
            <meshStandardMaterial
              color="#d8a55a"
              metalness={0.55}
              roughness={0.43}
            />
          </mesh>
        ))}
      </group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[34, 60]} />
        {quality === 'LITE' ? (
          <meshStandardMaterial {...finish} />
        ) : (
          <MeshReflectorMaterial
            {...finish}
            resolution={quality === 'ULTRA' ? 768 : 384}
            blur={[180, 55]}
            mixBlur={1.25}
            mixStrength={12}
            mirror={0.48}
          />
        )}
      </mesh>
    </>
  );
}
