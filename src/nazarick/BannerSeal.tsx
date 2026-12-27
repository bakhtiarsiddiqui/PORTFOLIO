import { member } from './court';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { CanvasTexture, SRGBColorSpace, type PlaneGeometry } from 'three';
import { useCourt } from './store';

export function BannerSeal({
  label,
  offset,
}: {
  label: string;
  offset: number;
}) {
  const guardian = useCourt((state) => state.guardian);
  const fabric = useRef<PlaneGeometry>(null!);
  const reduced = useCourt((state) => state.reduced);
  useFrame(({ clock }) => {
    const geometry = fabric.current;
    const { position, uv } = geometry.attributes;
    const t = reduced ? 0 : clock.elapsedTime;
    // Keep the embroidered panel inside its metal frame and above the lining.
    for (let i = 0; i < position.count; i++) {
      const u = uv.getX(i),
        v = uv.getY(i);
      const envelope = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
      position.setZ(
        i,
        envelope *
          (0.009 * Math.sin(22 * u + t * 1.3 + v) +
            0.004 * Math.cos(39 * u - 2 * t + 2 * v)),
      );
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();
  });
  const map = useMemo(() => {
    const surface = document.createElement('canvas');
    surface.width = 768;
    surface.height = 900;
    const ink = surface.getContext('2d')!;
    ink.scale(3, 3);
    const cloth = ink.createLinearGradient(0, 0, 256, 300);
    cloth.addColorStop(0, member(label).tint);
    cloth.addColorStop(0.52, '#101b30');
    cloth.addColorStop(1, member(label).tint);
    ink.fillStyle = cloth;
    ink.fillRect(0, 0, 256, 300);
    for (let x = 0; x < 256; x++) {
      const ripple = Math.sin(x * 0.122) + 0.5 * Math.cos(0.24 * x);
      ink.fillStyle =
        ripple > 0
          ? 'rgba(182,207,255,' + ripple * 0.13 + ')'
          : 'rgba(0,0,0,' + -ripple * 0.3 + ')';
      ink.fillRect(x, 0, 1, 300);
    }
    const thread = ink.createLinearGradient(0, 0, 200, 300);
    const cool = label === 'Projects' || label === 'About';
    thread.addColorStop(0, cool ? '#89c2ff' : '#d69240');
    thread.addColorStop(0.42, '#ffffef');
    thread.addColorStop(1, cool ? '#6faad9' : '#dfa061');
    ink.strokeStyle = ink.fillStyle = thread;
    ink.lineWidth = 2;
    ink.strokeRect(9, 9, 238, 282);
    ink.stroke(
      new Path2D(
        'M28 17 H228 Q228 35 239 36 V264 Q222 264 222 283 H34 Q34 264 17 264 V36 Q28 35 28 17Z',
      ),
    );
    ink.save();
    ink.translate(128, 116);
    const points =
      (
        { Projects: 6, About: 8, Contact: 4, Experience: 5 } as Record<
          string,
          number
        >
      )[label] ?? 10;
    for (let i = 0; i < points; i++) {
      ink.rotate((Math.PI * 2) / points);
      ink.fill(new Path2D('M0 -84 L6 -61 L2 -33 L0 -22 L-2 -33 L-6 -61Z'));
      ink.lineWidth = 3;
      ink.stroke(
        new Path2D(
          'M-12 -63 L0 -48 L12 -63 M-17 -53 Q0 -38 0 -27 Q0 -38 17 -53',
        ),
      );
    }
    for (const radius of [19, 38, 69]) {
      ink.beginPath();
      ink.arc(0, 0, radius, 0, Math.PI * 2);
      ink.lineWidth = 1.5;
      ink.stroke();
    }
    ink.fill(new Path2D('M0 -18 L10 0 L0 18 L-10 0Z'));
    ink.restore();
    ink.font = 'bold 26px Georgia, serif';
    ink.textAlign = 'center';
    ink.fillText(label.toUpperCase(), 128, 235, 204);
    ink.fill(
      new Path2D(
        'M38 258 L114 256 L128 250 L142 256 L218 258 L142 260 L128 266 L114 260Z',
      ),
    );
    const texture = new CanvasTexture(surface);
    texture.anisotropy = 4;
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, [label]);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <mesh position={[-0.42, offset + 0.25, 0.035]}>
      <planeGeometry ref={fabric} args={[0.72, 1.04, 32, 10]} />
      <meshStandardMaterial
        map={map}
        roughness={0.78}
        emissive="#87c4f2"
        emissiveMap={map}
        emissiveIntensity={
          useCourt.getState().section === label &&
          (guardian === 'present' || guardian === 'transition')
            ? 0.7
            : 0.15
        }
      />
    </mesh>
  );
}
