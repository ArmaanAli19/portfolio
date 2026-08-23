import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { type CSSProperties } from "react";

function CameraRig() {
  const { camera } = useThree();

  useEffect(() => {
    const onScroll = () => {
      const scroll = window.scrollY;

      gsap.to(camera.position, {
        z: 5 + scroll * 0.01,
        y: 1 + scroll * 0.002,
        duration: 0.6,
      });

      camera.lookAt(0, 0, 0);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [camera]);

  return null;
}

/* ================= LIGHT ================= */
function DynamicLight() {
  const light = useRef<THREE.DirectionalLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (light.current) {
      light.current.intensity = 1 + Math.sin(t * 0.3);
    }
  });

  return <directionalLight ref={light} position={[5, 5, 5]} />;
}

/* ================= SCENE ================= */
function Scene() {
  return (
    <>
      <CameraRig />
      <DynamicLight />
      <Environment preset="city" />

      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2, 0.5, 1]} />
          <meshStandardMaterial color="black" metalness={1} roughness={0.2} />
        </mesh>
      </Float>
    </>
  );
}

/* ================= STYLES (FIXED TS SAFE) ================= */
const styles: Record<string, CSSProperties> = {
  wrapper: {
    width: "100vw",
    height: "200vh",
    background: "black",
  },

  hud: {
    position: "fixed",
    top: 20,
    right: 20,
    color: "white",
    background: "rgba(255,255,255,0.08)",
    padding: 12,
    borderRadius: 12,
    backdropFilter: "blur(20px)",
    fontFamily: "Arial",
  },
};

/* ================= APP ================= */
export default function App() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.hud}>Scroll Engine Active 🚗</div>

      <Canvas camera={{ position: [0, 1, 5], fov: 60 }}>
        <Scene />
      </Canvas>
    </div>
  );
}