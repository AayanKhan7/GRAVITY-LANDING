import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

/* ===== PRELOAD MODELS (CRITICAL) ===== */
useGLTF.preload('/models/textured_x-wing_low_poly.glb');
useGLTF.preload('/models/low_poly_tie_fighter.glb');
useGLTF.preload('/models/star_wars_tie_bomber.glb');
useGLTF.preload('/models/star_wars_tieca_punisher.glb');
useGLTF.preload('/models/frigata_nebulon_b_frigate_nebulon_b.glb');

const Ship = ({ position, rotation, modelPath, scale = 1 }) => {
  const shipRef = useRef();
  const { scene } = useGLTF(modelPath);

  // Clone ONCE and prevent auto-disposal
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });
    return clone;
  }, [scene]);

  useFrame(({ clock }) => {
    if (!shipRef.current) return;

    const t = clock.getElapsedTime();

    // Extremely subtle drift (almost static)
    shipRef.current.position.y =
      position[1] + Math.sin(t * 0.3) * 0.01;
    shipRef.current.position.x =
      position[0] + Math.sin(t * 0.2) * 0.008;
  });

  return (
    <primitive
      ref={shipRef}
      object={model}
      position={position}
      rotation={rotation}
      scale={scale}
      dispose={null}   // 🔒 VERY IMPORTANT
    />
  );
};

export default Ship;
