import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';
import { useCourt } from './store';

export function BannerSeal() {
  const guardian = useCourt(state => state.guardian);
  const map = useMemo(() => {
    const surface = document.createElement('canvas');
    surface.width = 256;
    surface.height = 300;
    const ink = surface.getContext('2d')!;
    const cloth = ink.createLinearGradient(0, 0, 256, 300);
    cloth.addColorStop(0, '#254d75');
    cloth.addColorStop(.52, '#101b30');
    cloth.addColorStop(1, '#286078');
    ink.fillStyle = cloth;
    ink.fillRect(0, 0, 256, 300);
    ink.strokeStyle = '#9fc3dc';
    ink.lineWidth = 2;
    ink.strokeRect(13, 13, 230, 274);
    ink.strokeRect(21, 21, 214, 258);
    ink.beginPath();
    ink.moveTo(128, 56);
    ink.lineTo(175, 113);
    ink.lineTo(128, 170);
    ink.lineTo(81, 113);
    ink.closePath();
    ink.stroke();
    ink.fillStyle = '#e7f8ff';
    ink.font = '48px Georgia, serif';
    ink.textAlign = 'center';
    ink.fillText('✦', 128, 130);
    ink.font = '22px Georgia, serif';
    ink.fillText('PROJECTS', 128, 227);
    const texture = new CanvasTexture(surface);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, []);
  useEffect(() => () => map.dispose(), [map]);
  return <mesh position={[-.55, -.17, .027]}>
    <planeGeometry args={[.89, 1.04]} />
    <meshStandardMaterial map={map} roughness={.78} emissive="#87c4f2" emissiveMap={map}
      emissiveIntensity={guardian === 'present' || guardian === 'transition' ? .7 : .15} />
  </mesh>;
}
