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
// Use rest coordinates so the highlight travels with the lock as the head turns.
export function finish(model: Object3D, hairTime?: { value: number }) {
  model.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const mat = node.material;
    if (
      !(mat instanceof MeshStandardMaterial) ||
      mat.bumpMap ||
      mat.emissiveIntensity > 1
    )
      return;
    if (
      !(node instanceof SkinnedMesh) &&
      ['limestone', 'basalt', 'bronze', 'inlay'].includes(mat.name)
    ) {
      mat.onBeforeCompile = (shader) => {
        shader.vertexShader =
          'varying vec3 vStone;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nvStone=position;',
          );
        shader.fragmentShader =
          'varying vec3 vStone;\n' +
          shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
          #include <map_fragment>
          vec3 p = vStone;
          float seam = abs(fract(p.y*1.54)-.5);
          float mottle = sin(p.y*13.+sin(p.x*7.+p.z)*3.)*sin(10.*p.x+p.z*4.);
          float trace = sin(p.y*87.+sin(p.x*26.)*3.);
          float patina = .89 + .12*mottle + .045*trace;
          diffuseColor.rgb *= patina * (.78+.22*smoothstep(0.,.015,seam));
          diffuseColor.rgb *= mix(vec3(.5,.41,.43),vec3(1.),smoothstep(0.,1.4,p.y));
        `,
          );
      };
    }
    if (node instanceof SkinnedMesh && mat.name !== 'ink') {
      const mane = hairTime && mat.name === 'silk';
      mat.customProgramCacheKey = () => (mane ? 'court-mane' : 'court-armor');

      // Keep specular highlights continuous across the two diffuse bands.
      mat.onBeforeCompile = (shader) => {
        if (mane) {
          shader.uniforms.courtTime = hairTime;
          shader.vertexShader =
            'uniform float courtTime; varying vec2 vLock;\n' +
            shader.vertexShader.replace(
              '#include <begin_vertex>',
              `
            #include <begin_vertex>
            vLock=uv;
            float swing = (1.-smoothstep(1.45,1.92,position.y))*smoothstep(.09,.16,abs(position.x));
            transformed.x += .019*swing*sin(courtTime*1.75+position.y*6.);
          `,
            );
          shader.fragmentShader =
            'varying vec2 vLock;\n' +
            shader.fragmentShader.replace(
              '#include <map_fragment>',
              `
            #include <map_fragment>
            float ribbon=sin(vLock.x*75.4+vLock.y*1.5);
            float glint=1.-smoothstep(.01,.095,abs(vLock.y-.38+.015*ribbon));
            diffuseColor.rgb *= mix(vec3(1.,.97,.95),vec3(.52,.58,.81),smoothstep(.42,.98,vLock.y));
            diffuseColor.rgb *= .88+.095*ribbon+.26*glint;
          `,
            );
        }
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
