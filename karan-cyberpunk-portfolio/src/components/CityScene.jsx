import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const ORANGE = "#fca311";
const NAVY = "#14213d";
const PALE = "#e5e5e5";
const ASPHALT = "#202630";

/*
  Uses the professionally authored GLB models already specified in
  ASSET_SETUP.md. Keep the files in public/models/ with the same names.
*/

function GLBAsset({ file, position, height, rotation = 0 }) {
  const { scene } = useGLTF(`/models/${file}`);

  const model = useMemo(() => {
    const clone = scene.clone(true);

    // Third-party city assets can contain unrelated shop names/logos baked
    // into sign meshes or sign textures. Hide clearly named sign/text objects
    // and neutralize their materials so the portfolio uses only Karan's labels.
    clone.traverse((object) => {
      if (!object.isMesh) return;

      const meshName = (object.name || "").toLowerCase();
      const materialList = Array.isArray(object.material)
        ? object.material
        : [object.material];
      const materialNames = materialList
        .filter(Boolean)
        .map((material) => (material.name || "").toLowerCase())
        .join(" ");

      const isUnrelatedSign =
        /(logo|sign|signage|text|letter|poster|billboard|advert|brand|shop.?name)/i.test(
          `${meshName} ${materialNames}`,
        );

      if (isUnrelatedSign) {
        object.visible = false;
        return;
      }

      // Remove only emissive overlays that may carry baked neon lettering;
      // retain base colour, normal and roughness maps for architectural detail.
      for (const material of materialList) {
        if (!material) continue;
        material.emissiveMap = null;
        material.emissive?.set("#000000");
        material.emissiveIntensity = 0;
        material.needsUpdate = true;
      }
    });

    const bounds = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    bounds.getSize(size);
    bounds.getCenter(center);

    const scale = height / Math.max(size.y, 0.001);
    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale,
      -bounds.min.y * scale,
      -center.z * scale,
    );
    return clone;
  }, [scene, height]);

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <primitive object={model} />
    </group>
  );
}

function NeonProjectSign({
  position,
  title,
  subtitle,
  rotation = 0,
  width = 1.9,
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh>
        <boxGeometry args={[width, 0.52, 0.085]} />
        <meshStandardMaterial
          color="#101b30"
          emissive={ORANGE}
          emissiveIntensity={0.24}
          metalness={0.35}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, 0.245, 0]}>
        <boxGeometry args={[width + 0.06, 0.025, 0.11]} />
        <meshBasicMaterial color={ORANGE} />
      </mesh>
      <Text
        position={[0, 0.075, 0.052]}
        fontSize={title.length > 9 ? 0.16 : 0.19}
        maxWidth={width - 0.12}
        color={ORANGE}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
        outlineWidth={0.003}
        outlineColor="#05070b"
      >
        {title}
      </Text>
      <Text
        position={[0, -0.15, 0.052]}
        fontSize={0.085}
        maxWidth={width - 0.12}
        color={PALE}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
      >
        {subtitle}
      </Text>
    </group>
  );
}

function TechStackTotem({ position, title, subtitle, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.022, 0.03, 0.96, 8]} />
        <meshStandardMaterial color="#aeb8c7" metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.98, 0]}>
        <boxGeometry args={[1.32, 0.34, 0.075]} />
        <meshStandardMaterial
          color="#101b30"
          emissive={ORANGE}
          emissiveIntensity={0.18}
          metalness={0.35}
        />
      </mesh>
      <Text
        position={[0, 1.035, 0.045]}
        fontSize={title.length > 10 ? 0.105 : 0.13}
        maxWidth={1.24}
        color={ORANGE}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
      >
        {title}
      </Text>
      <Text
        position={[0, 0.91, 0.045]}
        fontSize={0.065}
        maxWidth={1.22}
        color={PALE}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
      >
        {subtitle}
      </Text>
    </group>
  );
}

function RoadMarkings() {
  const dashes = [];
  for (let i = -7; i <= 7; i++) {
    dashes.push(
      <mesh key={`h-${i}`} position={[i * 0.78, 0.045, 0]}>
        <boxGeometry args={[0.38, 0.012, 0.028]} />
        <meshBasicMaterial color="#dfe3e8" />
      </mesh>,
      <mesh key={`v-${i}`} position={[0, 0.047, i * 0.68]}>
        <boxGeometry args={[0.028, 0.012, 0.34]} />
        <meshBasicMaterial color="#dfe3e8" />
      </mesh>,
    );
  }

  return (
    <group>
      {/* Continuous asphalt across the whole district */}
      <mesh position={[0, -0.115, 0]}>
        <boxGeometry args={[13.6, 0.3, 11.7]} />
        <meshStandardMaterial
          color="#101722"
          roughness={0.9}
          metalness={0.25}
        />
      </mesh>

      {/* Crossroads are deliberately narrow so the four blocks meet the streets */}
      <mesh position={[0, 0.045, 0]}>
        <boxGeometry args={[13.45, 0.035, 1.42]} />
        <meshStandardMaterial color={ASPHALT} roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.048, 0]}>
        <boxGeometry args={[1.42, 0.04, 11.55]} />
        <meshStandardMaterial color={ASPHALT} roughness={0.96} />
      </mesh>

      {dashes}

      {/* Zebra crossings at each approach */}
      {[-1, 1].flatMap((side) =>
        Array.from({ length: 7 }, (_, i) => (
          <mesh
            key={`cross-${side}-${i}`}
            position={[-0.78 + i * 0.26, 0.075, side * 0.86]}
          >
            <boxGeometry args={[0.15, 0.014, 0.29]} />
            <meshBasicMaterial color="#f3f4f6" />
          </mesh>
        )),
      )}
      {[-1, 1].flatMap((side) =>
        Array.from({ length: 7 }, (_, i) => (
          <mesh
            key={`cross-v-${side}-${i}`}
            position={[side * 0.86, 0.078, -0.72 + i * 0.24]}
          >
            <boxGeometry args={[0.29, 0.014, 0.14]} />
            <meshBasicMaterial color="#f3f4f6" />
          </mesh>
        )),
      )}

      {/* Lane edge strips */}
      {[-0.74, 0.74].map((z, i) => (
        <mesh key={`edge-h-${i}`} position={[0, 0.07, z]}>
          <boxGeometry args={[13.3, 0.015, 0.025]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>
      ))}
      {[-0.74, 0.74].map((x, i) => (
        <mesh key={`edge-v-${i}`} position={[x, 0.072, 0]}>
          <boxGeometry args={[0.025, 0.015, 11.4]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>
      ))}

      {/* Kerbs around the four connected city blocks */}
      {[
        [-3.2, -2.82],
        [3.2, -2.82],
        [-3.2, 2.82],
        [3.2, 2.82],
      ].map(([x, z], i) => (
        <mesh key={`kerb-${i}`} position={[x, 0.12, z]}>
          <boxGeometry args={[5.0, 0.15, 4.2]} />
          <meshStandardMaterial color="#7c8490" roughness={0.9} />
        </mesh>
      ))}

      {/* Sidewalk paving - one continuous slab per block */}
      {[
        [-3.2, -2.82],
        [3.2, -2.82],
        [-3.2, 2.82],
        [3.2, 2.82],
      ].map(([x, z], i) => (
        <mesh key={`paving-${i}`} position={[x, 0.205, z]}>
          <boxGeometry args={[4.88, 0.035, 4.08]} />
          <meshStandardMaterial color="#687381" roughness={0.92} />
        </mesh>
      ))}
    </group>
  );
}

function StreetName({ position, name, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.018, 0.026, 0.96, 8]} />
        <meshStandardMaterial color="#c0c8d2" metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <boxGeometry args={[1.45, 0.25, 0.07]} />
        <meshStandardMaterial
          color={NAVY}
          emissive={ORANGE}
          emissiveIntensity={0.15}
        />
      </mesh>
      <Text
        position={[0, 0.92, 0.04]}
        fontSize={0.105}
        maxWidth={1.36}
        color={ORANGE}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
      >
        {name}
      </Text>
    </group>
  );
}

function StreetFurniture() {
  const lamps = [
    [-1.05, 0.22, -1.05],
    [1.05, 0.22, 1.05],
    [-6.25, 0.22, 1.05],
    [6.25, 0.22, -1.05],
    [-1.0, 0.22, 4.2],
    [1.0, 0.22, -4.2],
  ];

  return (
    <group>
      {lamps.map((p, i) => (
        <group key={`lamp-${i}`} position={p}>
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.022, 0.035, 1.5, 8]} />
            <meshStandardMaterial color="#b9c2cf" metalness={0.7} />
          </mesh>
          <mesh position={[0.16, 1.49, 0]}>
            <boxGeometry args={[0.34, 0.065, 0.11]} />
            <meshBasicMaterial color={ORANGE} />
          </mesh>
          <pointLight
            position={[0.16, 1.4, 0]}
            color={ORANGE}
            intensity={0.2}
            distance={2.0}
          />
        </group>
      ))}

      {/* Named roads use Karan's actual Java / React / database stack */}
      <StreetName position={[-1.0, 0.22, -0.92]} name="JAVA AVENUE" />
      <StreetName
        position={[1.0, 0.22, 0.92]}
        name="SPRING BOOT ST."
        rotation={Math.PI}
      />
      <StreetName
        position={[-6.25, 0.22, 0.15]}
        name="REACT LANE"
        rotation={Math.PI / 2}
      />
      <StreetName
        position={[6.25, 0.22, -0.15]}
        name="DATABASE DRIVE"
        rotation={-Math.PI / 2}
      />

      {/* Trees and planters on the outer sidewalk edges */}
      {[
        [-5.0, 0.25, -4.25],
        [5.0, 0.25, 4.25],
        [-1.1, 0.25, 4.25],
        [1.1, 0.25, -4.25],
        [-5.0, 0.25, 0.95],
        [5.0, 0.25, -0.95],
      ].map((p, i) => (
        <group key={`tree-${i}`} position={p}>
          <mesh position={[0, 0.27, 0]}>
            <cylinderGeometry args={[0.055, 0.08, 0.54, 7]} />
            <meshStandardMaterial color="#76543a" />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <icosahedronGeometry args={[0.29, 1]} />
            <meshStandardMaterial color="#365340" roughness={0.95} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Vehicle({ position, color, direction = 1, speed = 0.2, axis = "x" }) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (!ref.current) return;
    const limit = 6.45;
    ref.current.position[axis] += delta * speed * direction;
    if (ref.current.position[axis] > limit) ref.current.position[axis] = -limit;
    if (ref.current.position[axis] < -limit) ref.current.position[axis] = limit;
  });

  return (
    <group ref={ref} position={position}>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.48, 0.16, 0.23]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0.02, 0.225, 0]}>
        <boxGeometry args={[0.24, 0.11, 0.19]} />
        <meshBasicMaterial color="#cbd9e8" />
      </mesh>
      <mesh position={[0.245, 0.14, 0.075]}>
        <boxGeometry args={[0.025, 0.045, 0.035]} />
        <meshBasicMaterial color="#fff0bf" />
      </mesh>
    </group>
  );
}

function TrafficSignals() {
  return (
    <group>
      {[
        [-0.95, 0.22, -0.95],
        [0.95, 0.22, 0.95],
        [-0.95, 0.22, 0.95],
        [0.95, 0.22, -0.95],
      ].map((p, i) => (
        <group key={i} position={p}>
          <mesh position={[0, 0.44, 0]}>
            <cylinderGeometry args={[0.018, 0.026, 0.88, 6]} />
            <meshStandardMaterial color="#b8c1cc" />
          </mesh>
          <mesh position={[0, 0.94, 0]}>
            <boxGeometry args={[0.14, 0.34, 0.12]} />
            <meshStandardMaterial color="#090d15" />
          </mesh>
          {["#e74c3c", ORANGE, "#67b77a"].map((color, j) => (
            <mesh key={j} position={[0, 1.04 - j * 0.105, 0.064]}>
              <circleGeometry args={[0.027, 12]} />
              <meshBasicMaterial color={color} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function CityDistrict() {
  const district = useRef();

  useFrame((state, delta) => {
    if (!district.current) return;
    // Subtle parallax layered over the camera's orbit interaction.
    district.current.rotation.x = THREE.MathUtils.damp(
      district.current.rotation.x,
      -state.pointer.y * 0.025,
      2.0,
      delta,
    );
    district.current.rotation.z = THREE.MathUtils.damp(
      district.current.rotation.z,
      state.pointer.x * 0.018,
      2.0,
      delta,
    );
  });

  return (
    <group ref={district}>
      <RoadMarkings />

      {/* Main skyline: four quadrants now sit close to the junction */}
      <GLBAsset
        file="corner-block.glb"
        position={[-3.2, 0.23, -2.82]}
        height={4.15}
        rotation={0.12}
      />
      <GLBAsset
        file="corner-block.glb"
        position={[3.2, 0.23, -2.82]}
        height={3.65}
        rotation={Math.PI - 0.12}
      />
      <GLBAsset
        file="container-flats.glb"
        position={[-3.2, 0.23, 2.82]}
        height={3.15}
        rotation={-0.18}
      />
      <GLBAsset
        file="container-flats.glb"
        position={[3.2, 0.23, 2.82]}
        height={3.35}
        rotation={Math.PI + 0.18}
      />

      {/* Fill the middle edges with compact retail / media structures */}
      <GLBAsset
        file="noodle-stall.glb"
        position={[-5.25, 0.23, -2.4]}
        height={1.8}
        rotation={0.2}
      />
      <GLBAsset
        file="noodle-stall.glb"
        position={[5.25, 0.23, 2.4]}
        height={1.8}
        rotation={Math.PI + 0.2}
      />
      <GLBAsset
        file="rooftop-screen.glb"
        position={[-5.15, 0.23, 2.45]}
        height={2.05}
        rotation={0.1}
      />
      <GLBAsset
        file="rooftop-screen.glb"
        position={[5.15, 0.23, -2.45]}
        height={2.05}
        rotation={Math.PI - 0.1}
      />
      <GLBAsset
        file="neon-sign.glb"
        position={[-1.85, 0.23, -4.75]}
        height={1.35}
        rotation={0}
      />
      <GLBAsset
        file="neon-sign.glb"
        position={[1.85, 0.23, 4.75]}
        height={1.35}
        rotation={Math.PI}
      />

      {/* Oversized, readable project signs facing the viewer */}
      <NeonProjectSign
        position={[-3.2, 2.65, -2.26]}
        title="CINEBOOK"
        subtitle="JAVA • SPRING BOOT"
        width={1.75}
      />
      <NeonProjectSign
        position={[3.2, 2.42, -2.26]}
        title="CONNECTIFY"
        subtitle="REAL-TIME CHAT"
        width={1.95}
      />
      <NeonProjectSign
        position={[-3.2, 2.15, 3.29]}
        title="LINK-FORGE"
        subtitle="URL SHORTENER"
        width={1.85}
      />

      <StreetFurniture />
      <TrafficSignals />

      {/* Readable signs use only technologies present in Karan's profile. */}
      <TechStackTotem
        position={[-5.25, 0.22, -0.65]}
        title="JAVA"
        subtitle="CORE JAVA"
      />
      <TechStackTotem
        position={[5.25, 0.22, 0.65]}
        title="SPRING BOOT"
        subtitle="REST API"
        rotation={Math.PI}
      />
      <TechStackTotem
        position={[-5.2, 0.22, 0.85]}
        title="REACT.JS"
        subtitle="FRONTEND"
        rotation={Math.PI / 2}
      />
      <TechStackTotem
        position={[5.2, 0.22, -0.85]}
        title="POSTGRESQL"
        subtitle="DATABASE"
        rotation={-Math.PI / 2}
      />
      <TechStackTotem
        position={[-1.85, 0.22, -4.7]}
        title="HIBERNATE"
        subtitle="JPA ORM"
      />
      <TechStackTotem
        position={[1.85, 0.22, 4.7]}
        title="JWT"
        subtitle="SECURITY"
        rotation={Math.PI}
      />

      {/* Moving traffic on both roads */}
      <Vehicle position={[-6.2, 0.09, 0.34]} color={ORANGE} speed={0.32} />
      <Vehicle
        position={[5.7, 0.09, -0.34]}
        color={PALE}
        speed={0.27}
        direction={-1}
      />
      <Vehicle
        position={[0.34, 0.09, -5.8]}
        color="#4e83c8"
        speed={0.24}
        axis="z"
        direction={1}
      />
      <Vehicle
        position={[-0.34, 0.09, 5.8]}
        color="#d7dce4"
        speed={0.22}
        axis="z"
        direction={-1}
      />

      {/* Floating city plinth and illuminated perimeter */}
      <mesh position={[0, -0.34, 0]}>
        <boxGeometry args={[13.9, 0.32, 12.0]} />
        <meshStandardMaterial color={NAVY} metalness={0.55} roughness={0.42} />
      </mesh>
      <mesh position={[0, -0.17, 0]}>
        <boxGeometry args={[13.92, 0.025, 12.02]} />
        <meshBasicMaterial color={ORANGE} />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#03050a"]} />
      <fog attach="fog" args={["#03050a", 24, 42]} />
      <ambientLight intensity={1.75} />
      <directionalLight position={[8, 13, 9]} intensity={2.1} />
      <pointLight
        position={[-7, 6, 4]}
        color={ORANGE}
        intensity={1.7}
        distance={22}
      />
      <pointLight
        position={[7, 5, -5]}
        color="#6687c2"
        intensity={1.25}
        distance={22}
      />

      <Suspense fallback={null}>
        <CityDistrict />
      </Suspense>

      <OrbitControls
        makeDefault
        target={[0, 1.05, 0]}
        enableDamping
        dampingFactor={0.055}
        enablePan={false}
        enableZoom
        minDistance={10.5}
        maxDistance={17.5}
        minPolarAngle={0.62}
        maxPolarAngle={1.22}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export default function CityScene() {
  return (
    <Canvas
      camera={{ position: [11.4, 9.2, 12.4], fov: 35 }}
      dpr={[1, 1.2]}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      performance={{ min: 0.55 }}
    >
      <Scene />
    </Canvas>
  );
}
