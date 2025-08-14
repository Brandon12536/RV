import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere } from '@react-three/drei'

const Skybox: React.FC = () => {
  const cloudsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (cloudsRef.current) {
      // Animación de nubes
      cloudsRef.current.rotation.y = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <>
      {/* Cielo base */}
      <Sphere args={[500, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#87ceeb" side={1} />
      </Sphere>

      {/* Nubes */}
      <group ref={cloudsRef}>
        <Clouds />
      </group>

      {/* Estrellas */}
      <Stars />

      {/* Efectos atmosféricos */}
      <AtmosphericEffects />

      {/* Sol */}
      <Sun />

      {/* Luna */}
      <Moon />
    </>
  )
}

// Componente para nubes
const Clouds: React.FC = () => {
  const cloudPositions = [
    [50, 30, 50],
    [-50, 25, 30],
    [30, 35, -40],
    [-40, 28, -50],
    [60, 32, 20],
    [-60, 26, 60],
    [20, 30, 70],
    [-30, 34, -30],
    [70, 29, -60],
    [-70, 31, 40]
  ]

  return (
    <group>
      {cloudPositions.map((position, index) => (
        <Cloud key={index} position={position} />
      ))}
    </group>
  )
}

// Componente individual de nube
const Cloud: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Cuerpo principal de la nube */}
      <Sphere args={[8, 8, 8]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#fff" transparent opacity={0.8} />
      </Sphere>
      
      {/* Partes adicionales de la nube */}
      <Sphere args={[6, 8, 8]} position={[5, 0, 0]}>
        <meshStandardMaterial color="#fff" transparent opacity={0.7} />
      </Sphere>
      
      <Sphere args={[7, 8, 8]} position={[-4, 0, 2]}>
        <meshStandardMaterial color="#fff" transparent opacity={0.7} />
      </Sphere>
      
      <Sphere args={[5, 8, 8]} position={[3, 0, -3]}>
        <meshStandardMaterial color="#fff" transparent opacity={0.7} />
      </Sphere>
      
      <Sphere args={[4, 8, 8]} position={[-2, 0, -4]}>
        <meshStandardMaterial color="#fff" transparent opacity={0.7} />
      </Sphere>
    </group>
  )
}

// Componente para estrellas
const Stars: React.FC = () => {
  const starCount = 200
  const stars = Array.from({ length: starCount }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 1000,
      Math.random() * 200 + 50,
      (Math.random() - 0.5) * 1000
    ] as [number, number, number],
    size: Math.random() * 0.5 + 0.1,
    brightness: Math.random() * 0.5 + 0.5
  }))

  return (
    <group>
      {stars.map((star, index) => (
        <Sphere
          key={index}
          args={[star.size, 4, 4]}
          position={star.position}
        >
          <meshStandardMaterial
            color="#fff"
            emissive="#fff"
            emissiveIntensity={star.brightness}
          />
        </Sphere>
      ))}
    </group>
  )
}

// Componente para efectos atmosféricos
const AtmosphericEffects: React.FC = () => {
  return (
    <group>
      {/* Niebla atmosférica */}
      <Sphere args={[300, 16, 16]} position={[0, 0, 0]}>
        <meshBasicMaterial
          color="#87ceeb"
          transparent
          opacity={0.1}
          side={1}
        />
      </Sphere>

      {/* Capa de atmósfera superior */}
      <Sphere args={[400, 16, 16]} position={[0, 0, 0]}>
        <meshBasicMaterial
          color="#4169e1"
          transparent
          opacity={0.05}
          side={1}
        />
      </Sphere>
    </group>
  )
}

// Componente para el sol
const Sun: React.FC = () => {
  const sunRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (sunRef.current) {
      // Rotación del sol
      sunRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <group position={[100, 80, 100]}>
      {/* Sol principal */}
      <Sphere ref={sunRef} args={[15, 16, 16]}>
        <meshBasicMaterial
          color="#ffff00"
          emissive="#ffff00"
          emissiveIntensity={0.5}
        />
      </Sphere>

      {/* Corona solar */}
      <Sphere args={[20, 16, 16]}>
        <meshBasicMaterial
          color="#ffa500"
          transparent
          opacity={0.3}
        />
      </Sphere>

      {/* Rayos solares */}
      {Array.from({ length: 12 }).map((_, index) => {
        const angle = (index / 12) * Math.PI * 2
        return (
          <Sphere
            key={index}
            args={[2, 0.5, 0.5]}
            position={[
              Math.cos(angle) * 25,
              Math.sin(angle) * 25,
              0
            ]}
            rotation={[0, 0, angle]}
          >
            <meshBasicMaterial
              color="#ffff00"
              emissive="#ffff00"
              emissiveIntensity={0.3}
            />
          </Sphere>
        )
      })}
    </group>
  )
}

// Componente para la luna
const Moon: React.FC = () => {
  const moonRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (moonRef.current) {
      // Movimiento orbital de la luna
      const time = state.clock.elapsedTime * 0.05
      moonRef.current.position.x = Math.cos(time) * 80
      moonRef.current.position.z = Math.sin(time) * 80
    }
  })

  return (
    <group ref={moonRef} position={[80, 60, 0]}>
      {/* Luna principal */}
      <Sphere args={[8, 16, 16]}>
        <meshStandardMaterial
          color="#f0f0f0"
          emissive="#f0f0f0"
          emissiveIntensity={0.2}
        />
      </Sphere>

      {/* Cráteres lunares */}
      {Array.from({ length: 8 }).map((_, index) => {
        const angle = (index / 8) * Math.PI * 2
        const radius = Math.random() * 5 + 2
        return (
          <Sphere
            key={index}
            args={[Math.random() * 0.5 + 0.2, 8, 8]}
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle) * radius,
              8.1
            ]}
          >
            <meshStandardMaterial color="#c0c0c0" />
          </Sphere>
        )
      })}
    </group>
  )
}

export default Skybox
