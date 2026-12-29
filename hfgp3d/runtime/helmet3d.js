/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ three.js side of the helmet design: puts a baked hfgp-helmet-v1 map on the realistic racer (material RacerReal).
   Texture lookup by the rest-pose direction from the helmet centre (helmet_core.js), so the Tripo UVs don't matter.
   Painted only where the vertex follows the Head bone (aHelm) and the base texture is the white shell (visor, vents,
   screws keep their baked look; the shell's baked shading is kept by scaling the design colour with the texel brightness). */
import * as THREE from 'three';
import { PROFILES, FINISH } from './helmet_profiles.js';   // d411: the game takes only the profiles (helmet_core.js stays in helmet_app)

// per geometry (shared by clones): aHelm = the vertex's Head bone weight
export function prepareGeometry(mesh) {
  const g = mesh.geometry; if (g.attributes.aHelm) return;
  const hi = mesh.skeleton.bones.findIndex(b => b.name === 'Head'), si = g.attributes.skinIndex, sw = g.attributes.skinWeight, n = si.count, a = new Float32Array(n);
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === hi) a[i] += sw.getComponent(i, k);
  g.setAttribute('aHelm', new THREE.BufferAttribute(a, 1));
}

export function makeHelmetTexture(W = 1024) {
  const c = document.createElement('canvas'); c.width = W; c.height = W / 2;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

// add the helmet to one RacerReal material copy (call after boat_actor set it up); returns the uniforms
export function patchMaterial(m, tex, sex, finish = 'gloss') {
  const P = PROFILES[sex === 'f' || sex === 'female' ? 'female' : 'male'], F = FINISH[finish] || FINISH.gloss;
  const u = { helmMap: { value: tex }, helmC: { value: new THREE.Vector3(...P.centre) }, helmR: { value: P.radius }, helmCut: { value: new THREE.Vector2(...(P.cut || [1.6, 1.8])) }, helmCutB: { value: new THREE.Vector2(...(P.cutBack || P.cut || [1.6, 1.8])) }, helmMinEl: { value: Math.sin((P.minEl ?? -90) * Math.PI / 180) }, helmOn: { value: 1 },
    helmRough: { value: F.rough }, helmMetal: { value: F.metal }, helmFlip: { value: 0 }, helmFA: { value: new THREE.Color('#ffffff') }, helmFB: { value: new THREE.Color('#ffffff') } };
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    if (prev) prev.call(m, sh, r); Object.assign(sh.uniforms, u); const hasMask = sh.fragmentShader.includes('uniform sampler2D realMask');
    sh.vertexShader = 'attribute float aHelm;\nvarying vec3 vHelmP;\nvarying float vHelm;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHelmP = position; vHelm = aHelm;');
    sh.fragmentShader = 'uniform sampler2D helmMap;\nuniform vec3 helmC;\nuniform vec2 helmCut, helmCutB;\nuniform float helmR, helmMinEl, helmOn, helmRough, helmMetal, helmFlip;\nuniform vec3 helmFA, helmFB;\nvarying vec3 vHelmP;\nvarying float vHelm;\n' +
      sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 float helmK = 0.0, helmSh = 1.0, helmM = 0.0, helmV = 0.0; vec3 helmHC = vec3( 0.0 );
 { vec3 hd = vHelmP - helmC; float hr = length( hd ); hd /= max( hr, 1e-5 );
   vec3 bt = diffuseColor.rgb; float lum = dot( bt, vec3( 0.2126, 0.7152, 0.0722 ) ); float sat = max( bt.r, max( bt.g, bt.b ) ) - min( bt.r, min( bt.g, bt.b ) );
   vec2 huv = vec2( atan( hd.x, -hd.z ) * 0.15915494 + 0.5, 0.5 - asin( clamp( hd.y, -1.0, 1.0 ) ) * 0.31830989 );
   vec4 ht = texture2D( helmMap, huv ); helmV = 1.0 - smoothstep( 0.3, 0.45, ht.a );   // d524: map alpha 64 = the design also paints the visor (mirror colour, own brightness)
   helmK = helmOn * smoothstep( 0.45, 0.8, vHelm ) * ( 1.0 - smoothstep( helmR * mix( helmCut.x, helmCutB.x, smoothstep( 0.0, 0.3, hd.z ) ), helmR * mix( helmCut.y, helmCutB.y, smoothstep( 0.0, 0.3, hd.z ) ), hr ) ) * mix( smoothstep( ${ sex === 'f' || sex === 'female' ? '0.035, 0.09' : '0.07, 0.24' }, lum ) * ( 1.0 - smoothstep( 0.05, 0.14, sat ) * ( 1.0 - smoothstep( 0.4, 0.6, lum ) ) ), 1.0, helmV ) * smoothstep( helmMinEl - 0.04, helmMinEl + 0.04, hd.y );${ hasMask ? '\n   { vec3 hmk = texture2D( realMask, vMapUv ).rgb; helmK *= 1.0 - smoothstep( 0.02, 0.06, hmk.r + hmk.g + hmk.b ); }   // suit / vest zones (boat_actor realShader mask) are never helmet' : '' }
   vec3 hc = ht.rgb; helmHC = hc; helmM = clamp( ( ht.a - 0.502 ) / 0.498, 0.0, 1.0 ); helmSh = mix( clamp( lum / 0.74, 0.0, 1.12 ), 1.0, helmV );
   diffuseColor.rgb = mix( diffuseColor.rgb, hc * helmSh, helmK ); }`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 if ( helmFlip > 0.5 && helmK * helmM > 0.0 ) {   // colour-shift paint: face-on = map colour → helmFA → helmFB at grazing angles
   float hf = smoothstep( 0.15, 0.85, 1.0 - clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 ) );
   vec3 fc = hf < 0.5 ? mix( helmHC, helmFA, hf * 2.0 ) : mix( helmFA, helmFB, hf * 2.0 - 1.0 );
   diffuseColor.rgb = mix( diffuseColor.rgb, fc * helmSh, helmK * helmM ); }`)
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n roughnessFactor = mix( roughnessFactor, mix( helmRough, 0.07, helmV ), helmK ); metalnessFactor = mix( metalnessFactor, helmMetal, helmK );');
  };
  m.customProgramCacheKey = () => 'hfgpRealHelm' + (sex === 'f' || sex === 'female' ? 'F' : 'M') + (prev ? prev.toString().length : 0);
  m.userData.helm = u; m.needsUpdate = true;
  return u;
}
export function setFlip(u, flip) { u.helmFlip.value = flip ? 1 : 0; if (flip) { u.helmFA.value.set(flip.a); u.helmFB.value.set(flip.b || flip.a); } }
export function setFinish(u, finish) { const F = FINISH[finish] || FINISH.gloss; u.helmRough.value = F.rough; u.helmMetal.value = F.metal; }

// zones need the rest mesh + base texture as plain arrays
export function meshForZones(gltfScene) {
  let mesh = null; gltfScene.traverse(o => { if (o.isSkinnedMesh && !mesh) mesh = o; });
  const g = mesh.geometry, A = g.attributes;
  return { pos: A.position.array, uv: A.uv.array, idx: g.index ? g.index.array : null, si: A.skinIndex.array, sw: A.skinWeight.array, head: mesh.skeleton.bones.findIndex(b => b.name === 'Head') };
}
export function imageForZones(img, size = 2048) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, size, size);
  return { w: size, h: size, data: x.getImageData(0, 0, size, size).data };
}
