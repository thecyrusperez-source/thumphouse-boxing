import { Suspense, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { gallerySlabs } from "../../content/caseStudies";

/** World placement for each slab: alternating walls of a dark gallery. */
const SLAB_W = 4.6;
const SLAB_H = 2.875; // 16:10
const SPACING = 7;
const VIEW_OFFSET = 3.4; // camera distance from a slab when it is "centered"

function slabPosition(i: number): [number, number, number] {
  const side = i % 2 === 0 ? -1 : 1;
  return [side * 1.65, 0.1, -4 - i * SPACING];
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Backlit glass slab: the screenshot dims until the camera arrives, then a
 * gold light-sweep rakes across it. A constant faint gold rim sits on one
 * edge so every slab reads as lit metal-edged glass even in the distance.
 */
const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uCenter; // 0..1 how centered this slab is in frame
  uniform float uPass;   // 0..1 camera passing through this slab's window
  varying vec2 vUv;

  const vec3 GOLD = vec3(0.788, 0.635, 0.290);
  const vec3 CHAMPAGNE = vec3(0.961, 0.902, 0.722);

  void main() {
    vec3 col = texture2D(uMap, vUv).rgb;

    // Slabs sleep in the dark until the camera reaches them.
    col *= mix(0.22, 1.0, uCenter);

    // Gold light-sweep raking across the glass as the camera passes.
    float sweepX = uPass * 1.6 - 0.3;
    float diag = vUv.x + (vUv.y - 0.5) * 0.35;
    float band = exp(-pow((diag - sweepX) * 5.0, 2.0));
    col += CHAMPAGNE * band * 0.22 * uCenter;

    // Raking rim-light on the right edge + a whisper along the top.
    float rim = smoothstep(0.972, 1.0, vUv.x);
    float top = smoothstep(0.985, 1.0, vUv.y) * 0.5;
    col += GOLD * (rim + top) * (0.35 + 0.65 * uCenter);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function Slab({
  index,
  progressRef,
}: {
  index: number;
  progressRef: RefObject<number>;
}) {
  const texture = useTexture(gallerySlabs[index].image);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: texture },
          uCenter: { value: 0 },
          uPass: { value: 0 },
        },
        vertexShader,
        fragmentShader,
      }),
    [texture],
  );

  useFrame(() => {
    const n = gallerySlabs.length;
    // Slab i owns the progress window centered at (i + 1) / (n + 1).
    const center = (index + 1) / (n + 1);
    const w = 0.5 / (n + 1);
    const local = THREE.MathUtils.clamp(
      (progressRef.current - (center - w)) / (2 * w),
      0,
      1,
    );
    const centered = 1 - Math.abs(local * 2 - 1);
    material.uniforms.uCenter.value = THREE.MathUtils.smoothstep(
      centered,
      0,
      1,
    );
    material.uniforms.uPass.value = local;
  });

  const [x, y, z] = slabPosition(index);
  const tilt = (x < 0 ? 1 : -1) * 0.16;

  return (
    <mesh position={[x, y, z]} rotation={[0, tilt, 0]} material={material}>
      <planeGeometry args={[SLAB_W, SLAB_H]} />
    </mesh>
  );
}

function CameraRig({ progressRef }: { progressRef: RefObject<number> }) {
  const lightRef = useRef<THREE.PointLight>(null);

  const curve = useMemo(() => {
    const points: THREE.Vector3[] = [new THREE.Vector3(0, 0.35, 3.4)];
    gallerySlabs.forEach((_, i) => {
      const [x, , z] = slabPosition(i);
      // Swing gently toward the opposite wall of each slab.
      points.push(new THREE.Vector3(-x * 0.42, 0.18, z + VIEW_OFFSET));
    });
    const [lx, , lz] = slabPosition(gallerySlabs.length - 1);
    points.push(new THREE.Vector3(-lx * 0.2, 0.12, lz - 1.5));
    return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.6);
  }, []);

  const smoothed = useRef(0);

  useFrame(({ camera }, delta) => {
    smoothed.current = THREE.MathUtils.damp(
      smoothed.current,
      progressRef.current,
      4,
      delta,
    );
    const t = THREE.MathUtils.clamp(smoothed.current, 0, 1);
    const pos = curve.getPointAt(t);
    camera.position.copy(pos);

    // Look toward the slab currently owning the window, easing between them.
    const n = gallerySlabs.length;
    const idxF = THREE.MathUtils.clamp(t * (n + 1) - 1, 0, n - 1);
    const a = slabPosition(Math.floor(idxF));
    const b = slabPosition(Math.min(Math.ceil(idxF), n - 1));
    const f = THREE.MathUtils.smoothstep(idxF - Math.floor(idxF), 0, 1);
    const target = new THREE.Vector3(
      THREE.MathUtils.lerp(a[0], b[0], f) * 0.8,
      0.05,
      THREE.MathUtils.lerp(a[2], b[2], f),
    );
    camera.lookAt(target);

    if (lightRef.current) {
      lightRef.current.position.set(pos.x, pos.y + 1.6, pos.z - 1.2);
    }
  });

  return <pointLight ref={lightRef} intensity={6} color="#c9a24a" distance={9} decay={2} />;
}

export default function GalleryScene({
  progressRef,
}: {
  progressRef: RefObject<number>;
}) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ fov: 55, near: 0.1, far: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#060605"]} />
        <fog attach="fog" args={["#060605", 5, 16]} />
        <ambientLight intensity={0.25} />
        <CameraRig progressRef={progressRef} />
        {/* Gallery floor, barely there — catches the traveling gold light. */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, -16]}>
          <planeGeometry args={[24, 60]} />
          <meshStandardMaterial color="#0b0a08" roughness={0.85} metalness={0.15} />
        </mesh>
        <Suspense fallback={null}>
          {gallerySlabs.map((_, i) => (
            <Slab key={i} index={i} progressRef={progressRef} />
          ))}
        </Suspense>
      </Canvas>
    </div>
  );
}
