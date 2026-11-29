import * as THREE from 'three/webgpu';
import {
  color,
  positionWorld,
  normalWorld,
  cameraPosition,
  normalize,
  dot,
  mix,
  smoothstep,
  texture,
  vec3,
  uniform,
  sub,
  pow,
  mul,
  Fn
} from 'three/tsl';

/**
 * Creates TSL (Three.js Shading Language) nodes directly modeled after
 * the official three.js webgpu_tsl_earth example.
 * 
 * - atmosphereDayColor: #4db2ff
 * - atmosphereTwilightColor: #bc490b
 * - Sun direction driving the day/night terminator and twilight glow
 */
export function createEarthMaterialNodes({ dayTexture, nightTexture, specularTexture, sunDirection }) {
  const sunDirUniform = uniform(sunDirection.clone().normalize());

  // Earth Surface Node Material
  const earthMaterial = new THREE.MeshStandardNodeMaterial({
    roughness: 0.65,
    metalness: 0.1,
  });

  // Calculate sun orientation relative to world normal
  const sunOrientation = dot(sunDirUniform, normalWorld);

  // Day/night smooth mix transition
  const dayNightMix = smoothstep(-0.15, 0.4, sunOrientation);
  const dayColor = texture(dayTexture);
  const nightColor = texture(nightTexture);

  // Blended base albedo color
  earthMaterial.colorNode = mix(nightColor, dayColor, dayNightMix);

  // Specular / Roughness modulation: oceans are smoother and shinier
  const spec = texture(specularTexture).r;
  earthMaterial.roughnessNode = mix(0.85, 0.15, spec);
  earthMaterial.metalnessNode = mix(0.05, 0.35, spec);

  // Atmosphere Glow Shader on outer shell
  const atmosMaterial = new THREE.MeshBasicNodeMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const atmosDayColor = color('#4db2ff');
  const atmosTwilightColor = color('#bc490b');

  // View vector from pixel to camera
  const viewDir = normalize(sub(cameraPosition, positionWorld));
  
  // Outer atmosphere Fresnel calculation
  // (Dot product of normalWorld with viewDir for BackSide geometry)
  const atmosFresnel = pow(dot(normalWorld, viewDir), 2.2);

  // Blend day vs twilight color based on sun orientation
  const atmosColor = mix(atmosTwilightColor, atmosDayColor, smoothstep(-0.4, 0.6, sunOrientation));

  atmosMaterial.colorNode = atmosColor;
  atmosMaterial.opacityNode = mul(atmosFresnel, smoothstep(-0.5, 0.6, sunOrientation));

  return {
    earthMaterial,
    atmosMaterial,
    sunDirUniform
  };
}
