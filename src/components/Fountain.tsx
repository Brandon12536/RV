import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Sphere, Cylinder } from '@react-three/drei'

const Fountain: React.FC = () => {
  const waterRef = useRef<THREE.Group>(null)
  const particlesRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    // Animación del agua
    if (waterRef.current) {
      waterRef.current.rotation.y += 0.01
    }

    // Animación de las partículas de agua
    if (particlesRef.current) {
      particlesRef.current.children.forEach((particle, index) => {
        particle.position.y += 0.05 + Math.sin(state.clock.elapsedTime + index) * 0.02
        particle.position.x += Math.sin(state.clock.elapsedTime * 2 + index) * 0.01
        particle.position.z += Math.cos(state.clock.elapsedTime * 2 + index) * 0.01
        
        // Resetear partículas cuando suben demasiado
        if (particle.position.y > 3) {
          particle.position.y = 0.5
          particle.position.x = (Math.random() - 0.5) * 0.5
          particle.position.z = (Math.random() - 0.5) * 0.5
        }
      })
    }
  })

  return (
    <group position={[15, 0, 15]}>
      {/* Base de la fuente */}
      <Cylinder
        args={[2, 2.5, 0.5, 16]}
        position={[0, 0.25, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#666" />
      </Cylinder>

      {/* Piscina de agua */}
      <Cylinder
        args={[1.8, 1.8, 0.2, 16]}
        position={[0, 0.6, 0]}
      >
        <meshStandardMaterial color="#4FC3F7" transparent opacity={0.8} />
      </Cylinder>

      {/* Columna central */}
      <Cylinder
        args={[0.3, 0.3, 1.5, 8]}
        position={[0, 1.35, 0]}
        castShadow
      >
        <meshStandardMaterial color="#888" />
      </Cylinder>

      {/* Tazón superior */}
      <Cylinder
        args={[0.8, 0.4, 0.3, 8]}
        position={[0, 2.1, 0]}
        castShadow
      >
        <meshStandardMaterial color="#AAA" />
      </Cylinder>

      {/* Agua en el tazón */}
      <Cylinder
        args={[0.7, 0.3, 0.2, 8]}
        position={[0, 2.2, 0]}
      >
        <meshStandardMaterial color="#4FC3F7" transparent opacity={0.9} />
      </Cylinder>

      {/* Agua animada */}
      <group ref={waterRef} position={[0, 2.3, 0]}>
        <Cylinder
          args={[0.1, 0.1, 0.5, 8]}
        >
          <meshStandardMaterial color="#4FC3F7" transparent opacity={0.7} />
        </Cylinder>
      </group>

      {/* Partículas de agua */}
      <group ref={particlesRef}>
        {Array.from({ length: 20 }).map((_, index) => (
          <Sphere
            key={index}
            args={[0.02, 4, 4]}
            position={[
              (Math.random() - 0.5) * 0.5,
              0.5 + Math.random() * 0.5,
              (Math.random() - 0.5) * 0.5
            ]}
          >
            <meshStandardMaterial color="#4FC3F7" transparent opacity={0.6} />
          </Sphere>
        ))}
      </group>

      {/* Luces de la fuente */}
      <pointLight
        position={[0, 2.5, 0]}
        intensity={0.5}
        color="#4FC3F7"
        distance={5}
      />

      {/* Efectos de luz en el agua */}
      <pointLight
        position={[0, 0.6, 0]}
        intensity={0.3}
        color="#4FC3F7"
        distance={3}
      />
    </group>
  )
}

export default Fountain
