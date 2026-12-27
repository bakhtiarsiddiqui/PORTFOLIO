import {
  CanvasTexture,
  Mesh,
  MeshStandardMaterial,
  SkinnedMesh,
  RepeatWrapping,
  type Object3D,
} from 'three';

// Grayscale, linear data shared by all instances. Material UVs come from the DCC export.
const patterns = new Map<string, CanvasTexture>();
function relief(kind: string) {
  const cached = patterns.get(kind);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const raster = ctx.createImageData(256, 256);
  for (let i = 0; i < 65536; i++) {
    const x = i % 256,
      y = Math.floor(i / 256);
    const grain = Math.sin(i * 731.71) * Math.cos(x * 123.4 + y);
    const groove = Math.sin(0.09817477 * x + 4 * Math.cos(y * 0.09817477));
    const mark =
      kind === 'weave'
        ? 28 * Math.sin((x * Math.PI) / 2) * Math.sin((y * Math.PI) / 2)
        : kind === 'chased'
          ? groove > 0.91
            ? -62
            : 0
          : 20 * Math.sin(0.22 * y + Math.sin(x * 0.15));
    const value = 175 + grain * 56 + mark;
    raster.data.set([value, value, value, 255], i * 4);
  }
  ctx.putImageData(raster, 0, 0);
  const map = new CanvasTexture(canvas);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.anisotropy = 4;
  patterns.set(kind, map);
  return map;
}
export function finish(model: Object3D) {
  model.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const mat = node.material;
    if (
      !(mat instanceof MeshStandardMaterial) ||
      mat.bumpMap ||
      mat.emissiveIntensity > 1
    )
      return;
    if (node instanceof SkinnedMesh && mat.name !== 'ink') {
      // Keep specular highlights continuous across the two diffuse bands.
      mat.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
          float key = dot(normal,normalize(vec3(-0.65,0.55,0.63)));
          float band = smoothstep(0.10,0.135,key);
          float rim = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
          vec3 edge = mix(vec3(1.,0.48,0.19),vec3(0.3,0.57,1.),smoothstep(-.2,.35,normal.x));
          outgoingLight *= mix(vec3(.61,.62,.77),vec3(1.04),band);
          outgoingLight += edge * rim * (.048+.22*max(0.,normal.y));
          #include <opaque_fragment>
        `,
        );
      };
      mat.needsUpdate = true;
    }
    const cloth = ['velvet', 'silk', 'wine'].includes(mat.name);
    if (['ink', 'skin', 'glass'].includes(mat.name)) return;
    mat.bumpMap = relief(
      cloth ? 'weave' : mat.name === 'inlay' ? 'chased' : 'stone',
    );
    mat.bumpScale = cloth ? 0.0009 : 0.0016;
    mat.roughnessMap = mat.bumpMap;
    mat.roughness = Math.min(1, mat.roughness * 1.35);
    mat.needsUpdate = true;
  });
}
