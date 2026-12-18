"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { MODULES, MODULE_BY_KEY, SHELL_KEY, type ModuleKey } from "@/data/modules";

export const MODEL_URL = "/models/kotak_setor_jelantah.glb";
const LIFT = 0.25; // the exploded model rises so the tanks stay above the floor
const HIGHLIGHT = new THREE.Color("#2fb3c0");

type SceneProps = {
  exploded: boolean;
  selected: ModuleKey | null;
  hovered: ModuleKey | null;
  onHover: (key: ModuleKey | null) => void;
  onSelect: (key: ModuleKey) => void;
  onExplode: () => void;
};

type MatState = {
  mat: THREE.MeshStandardMaterial;
  opacity: number;
  transparent: boolean;
  depthWrite: boolean;
  emissive: THREE.Color;
  emissiveIntensity: number;
};

type Group = {
  node: THREE.Object3D;
  mats: MatState[];
  center: THREE.Vector3; // bounding-box centre in model space, module at rest
  top: number;
  size: number;
  fade: number;
  glow: number;
};

type Groups = Record<string, Group>;

function moduleOf(obj: THREE.Object3D | null): string | null {
  for (let o = obj; o; o = o.parent) if (o.name.startsWith("CTRL_")) return o.name;
  return null;
}

/** Point of a module's label, in model space, following its exploded offset. */
function labelPoint(g: Group, out: THREE.Vector3) {
  return out.set(g.center.x + g.node.position.x, g.top + g.node.position.y + 0.04, g.center.z + g.node.position.z);
}

function Model({ exploded, selected, hovered, onHover, onSelect, onExplode, groupsRef }: SceneProps & { groupsRef: RefObject<Groups | null> }) {
  const gltf = useGLTF(MODEL_URL);
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const root = useRef<THREE.Group>(null);

  const groups = useMemo(() => {
    const out: Groups = {};
    for (const key of [SHELL_KEY, ...MODULES.map((m) => m.key)]) {
      const node = scene.getObjectByName(key);
      if (!node) continue;
      const mats: MatState[] = [];
      node.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
        mesh.material = mat;
        mats.push({
          mat,
          opacity: mat.opacity,
          transparent: mat.transparent,
          depthWrite: mat.depthWrite,
          emissive: mat.emissive.clone(),
          emissiveIntensity: mat.emissiveIntensity,
        });
      });
      const saved = node.position.clone();
      node.position.set(0, 0, 0);
      node.updateWorldMatrix(true, true);
      const box = new THREE.Box3().setFromObject(node);
      node.position.copy(saved);
      out[key] = {
        node,
        mats,
        center: box.getCenter(new THREE.Vector3()),
        top: box.max.y,
        size: box.getSize(new THREE.Vector3()).length(),
        fade: 1,
        glow: 0,
      };
    }
    return out;
  }, [scene]);

  useEffect(() => {
    groupsRef.current = groups;
  }, [groups, groupsRef]);

  useFrame((_, dt) => {
    if (root.current) root.current.position.y = THREE.MathUtils.damp(root.current.position.y, exploded ? LIFT : 0, 5, dt);
    for (const [key, g] of Object.entries(groups)) {
      const info = MODULE_BY_KEY[key as ModuleKey];
      const t = exploded && info ? info.explode : [0, 0, 0];
      g.node.position.x = THREE.MathUtils.damp(g.node.position.x, t[0], 5, dt);
      g.node.position.y = THREE.MathUtils.damp(g.node.position.y, t[1], 5, dt);
      g.node.position.z = THREE.MathUtils.damp(g.node.position.z, t[2], 5, dt);

      let fadeTarget = 1;
      if (key === SHELL_KEY) fadeTarget = exploded ? 0 : 1;
      else if (selected && selected !== key) fadeTarget = 0.14;
      g.fade = THREE.MathUtils.damp(g.fade, fadeTarget, 7, dt);

      const glowTarget = key !== SHELL_KEY && (hovered === key || selected === key) ? 1 : 0;
      g.glow = THREE.MathUtils.damp(g.glow, glowTarget, 9, dt);

      g.node.visible = g.fade > 0.02;
      const see = g.fade < 0.985;
      for (const s of g.mats) {
        s.mat.transparent = s.transparent || see;
        s.mat.opacity = s.opacity * g.fade;
        s.mat.depthWrite = see ? false : s.depthWrite;
        s.mat.emissive.copy(s.emissive).lerp(HIGHLIGHT, g.glow * 0.55);
        s.mat.emissiveIntensity = THREE.MathUtils.lerp(s.emissiveIntensity, Math.max(s.emissiveIntensity, 0.6), g.glow);
      }
    }
  });

  const pick = (e: ThreeEvent<PointerEvent | MouseEvent>): ModuleKey | typeof SHELL_KEY | null => {
    const key = moduleOf(e.object);
    if (!key) return null;
    if (key === SHELL_KEY) return exploded ? null : SHELL_KEY;
    if ((groups[key]?.fade ?? 1) < 0.5) return null; // dimmed parts let the pointer through
    return key as ModuleKey;
  };

  return (
    <group ref={root}>
      <primitive
        object={scene}
        onPointerMove={(e: ThreeEvent<PointerEvent>) => {
          const key = pick(e);
          if (!key) return;
          e.stopPropagation();
          document.body.style.cursor = "pointer";
          onHover(exploded && key !== SHELL_KEY ? key : null);
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
          onHover(null);
        }}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          const key = pick(e);
          if (!key) return;
          e.stopPropagation();
          if (!exploded) onExplode();
          else if (key !== SHELL_KEY) onSelect(key);
        }}
      />
    </group>
  );
}

/** Moves the DOM labels over their modules every frame. */
function LabelProjector({ groupsRef, labels }: { groupsRef: RefObject<Groups | null>; labels: RefObject<(HTMLElement | null)[]> }) {
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const groups = groupsRef.current;
    if (!groups) return;
    // read the live canvas box: the layout changes when the panel opens
    const size = { width: gl.domElement.clientWidth, height: gl.domElement.clientHeight };
    camera.updateMatrixWorld();
    MODULES.forEach((m, i) => {
      const el = labels.current[i];
      const g = groups[m.key];
      if (!el || !g || !g.node.parent) return;
      g.node.parent.localToWorld(labelPoint(g, v));
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width;
      const y = (-v.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.style.visibility = v.z > 1 ? "hidden" : "";
    });
  });
  return null;
}

function CameraRig({ exploded, selected, groupsRef }: { exploded: boolean; selected: ModuleKey | null; groupsRef: RefObject<Groups | null> }) {
  const { camera } = useThree();
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const goal = useRef({ pos: new THREE.Vector3(2.1, 1.35, 3.0), target: new THREE.Vector3(0, 0.66, 0), moving: true });

  useEffect(() => {
    const g = goal.current;
    if (!exploded) {
      g.pos.set(2.1, 1.35, 3.0);
      g.target.set(0, 0.66, 0);
    } else if (!selected) {
      g.pos.set(2.75, 1.95, 4.35);
      g.target.set(-0.05, 0.92, 0);
    } else {
      const grp = groupsRef.current?.[selected];
      const info = MODULE_BY_KEY[selected];
      if (grp && info) {
        const t = grp.center.clone().add(new THREE.Vector3(...info.explode)).add(new THREE.Vector3(0, LIFT, 0));
        const dist = Math.max(0.8, grp.size * 2.2);
        g.target.copy(t);
        g.pos.copy(t).add(new THREE.Vector3(0.62, 0.38, 1).normalize().multiplyScalar(dist));
      }
    }
    // narrow (portrait) canvases need the camera further back to fit the same width
    const fit = exploded ? Math.max(1, 1.15 / aspect) : 1;
    g.pos.sub(g.target).multiplyScalar(fit).add(g.target);
    g.moving = true;
  }, [exploded, selected, groupsRef, aspect]);

  useEffect(() => {
    if (!controls) return;
    const stop = () => (goal.current.moving = false);
    controls.addEventListener("start", stop);
    return () => controls.removeEventListener("start", stop);
  }, [controls]);

  useFrame((_, dt) => {
    const g = goal.current;
    if (!g.moving || !controls) return;
    for (const axis of ["x", "y", "z"] as const) {
      camera.position[axis] = THREE.MathUtils.damp(camera.position[axis], g.pos[axis], 3.2, dt);
      controls.target[axis] = THREE.MathUtils.damp(controls.target[axis], g.target[axis], 3.2, dt);
    }
    controls.update();
    if (camera.position.distanceTo(g.pos) < 0.004 && controls.target.distanceTo(g.target) < 0.004) g.moving = false;
  });
  return null;
}

/** Lets the DOM zoom buttons move the camera toward or away from the orbit target. */
function ZoomBridge({ zoomRef }: { zoomRef: RefObject<((factor: number) => void) | null> }) {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  useEffect(() => {
    zoomRef.current = (factor: number) => {
      if (!controls) return;
      controls.dispatchEvent({ type: "start", target: controls }); // hands the camera to the visitor, as a wheel turn does
      const offset = camera.position.clone().sub(controls.target);
      const len = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
      camera.position.copy(controls.target).add(offset.setLength(len));
      controls.update();
      controls.dispatchEvent({ type: "end", target: controls });
    };
    return () => {
      zoomRef.current = null;
    };
  }, [camera, controls, zoomRef]);
  return null;
}

function Loader() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return (
    <div className="loader" role="status">
      Memuat model 3D… {Math.round(progress)}%
    </div>
  );
}

export default function Scene(props: SceneProps) {
  const groupsRef = useRef<Groups | null>(null);
  const labels = useRef<(HTMLElement | null)[]>([]);
  const zoomRef = useRef<((factor: number) => void) | null>(null);
  const { exploded, selected, hovered, onHover, onSelect } = props;

  return (
    <>
      <Loader />
      <Canvas
        camera={{ position: [2.1, 1.35, 3.0], fov: 32, near: 0.05, far: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onPointerMissed={() => onHover(null)}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.2} position={[3, 3, 4]} scale={[4, 3, 1]} />
          <Lightformer form="rect" intensity={1.2} position={[-4, 2, 2]} scale={[3, 3, 1]} />
          <Lightformer form="rect" intensity={1.6} position={[0, 4, -4]} scale={[5, 2, 1]} />
          <Lightformer form="ring" intensity={0.8} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={3} />
        </Environment>
        <Suspense fallback={null}>
          <Model {...props} groupsRef={groupsRef} />
          <CameraRig exploded={exploded} selected={selected} groupsRef={groupsRef} />
          <LabelProjector groupsRef={groupsRef} labels={labels} />
        </Suspense>
        <ZoomBridge zoomRef={zoomRef} />
        <ContactShadows position={[0, 0, 0]} opacity={0.42} scale={5} blur={2.6} far={2.2} resolution={1024} />
        <OrbitControls
          makeDefault
          enableDamping
          enablePan={false}
          enableZoom
          zoomSpeed={0.8}
          minDistance={0.8}
          maxDistance={8}
          minPolarAngle={0.25}
          maxPolarAngle={Math.PI / 2 - 0.04}
        />
      </Canvas>

      <div className="xp__zoom" role="group" aria-label="Zoom model">
        <button type="button" className="xp__zoom-btn" aria-label="Perbesar model" onClick={() => zoomRef.current?.(0.8)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg>
        </button>
        <button type="button" className="xp__zoom-btn" aria-label="Perkecil model" onClick={() => zoomRef.current?.(1.25)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" /></svg>
        </button>
      </div>

      <div className="labels" aria-hidden={!exploded}>
        {MODULES.map((m, i) => (
          <button
            key={m.key}
            ref={(el) => {
              labels.current[i] = el;
            }}
            type="button"
            aria-label={`${m.no}. ${m.name}`}
            tabIndex={exploded ? 0 : -1}
            onClick={() => onSelect(m.key)}
            onPointerEnter={() => onHover(m.key)}
            onPointerLeave={() => onHover(null)}
            className={[
              "label3d",
              exploded ? "is-shown" : "",
              selected === m.key || hovered === m.key ? "is-active" : "",
              selected && selected !== m.key ? "is-dim" : "",
            ].join(" ")}
          >
            <span className="label3d-no">{m.no}</span>
            <span className="label3d-name">{m.name}</span>
          </button>
        ))}
      </div>
    </>
  );
}

useGLTF.preload(MODEL_URL);
