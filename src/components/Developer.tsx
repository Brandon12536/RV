import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Box, Sphere, Cylinder, Torus } from '@react-three/drei'
import { Interactive } from '@react-three/xr'
import { useVRStore } from '../stores/vrStore'
import { Developer as DeveloperType } from '../stores/vrStore'

interface DeveloperProps {
  developer: DeveloperType
}

const Developer: React.FC<DeveloperProps> = ({ developer }) => {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Mesh>(null)
  const bodyRef = useRef<THREE.Mesh>(null)
  const leftArmRef = useRef<THREE.Mesh>(null)
  const rightArmRef = useRef<THREE.Mesh>(null)
  const { updateDeveloper } = useVRStore()
  const [isHovered, setIsHovered] = useState(false)

  useFrame((state) => {
    if (groupRef.current) {
      // Animación de respiración
      const breathing = Math.sin(state.clock.elapsedTime * 2) * 0.02
      bodyRef.current!.scale.y = 1 + breathing
      
      // Movimiento sutil de la cabeza
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      }

      // Animación de brazos si está trabajando
      if (developer.isWorking && leftArmRef.current && rightArmRef.current) {
        const armMovement = Math.sin(state.clock.elapsedTime * 3) * 0.1
        leftArmRef.current.rotation.z = armMovement
        rightArmRef.current.rotation.z = -armMovement
      }
    }
  })

  const handleClick = () => {
    // Cambiar estado de trabajo al hacer clic
    updateDeveloper(developer.id, {
      isWorking: !developer.isWorking
    })
  }

  const handleHover = () => {
    setIsHovered(true)
  }

  const handleUnhover = () => {
    setIsHovered(false)
  }

  const getStatusColor = () => {
    return developer.isWorking ? '#00ff00' : '#ff4444'
  }

  const getStatusText = () => {
    return developer.isWorking ? 'Trabajando' : 'Descansando'
  }

  const getClothingColor = () => {
    const colors = ['#4a90e2', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#34495e']
    return colors[developer.id.charCodeAt(developer.id.length - 1) % colors.length]
  }

  return (
    <group
      ref={groupRef}
      position={developer.position}
      rotation={developer.rotation}
      onClick={handleClick}
      onPointerOver={handleHover}
      onPointerOut={handleUnhover}
      scale={isHovered ? 1.1 : 1}
    >
      {/* Cuerpo principal */}
      <Box
        ref={bodyRef}
        args={[0.6, 1.2, 0.3]}
        position={[0, 0.6, 0]}
        castShadow
      >
        <meshStandardMaterial color={getClothingColor()} />
      </Box>

      {/* Camisa/Camiseta */}
      <Box
        args={[0.65, 0.8, 0.35]}
        position={[0, 0.8, 0]}
        castShadow
      >
        <meshStandardMaterial color="#ffffff" />
      </Box>

      {/* Cabeza */}
      <Sphere
        ref={headRef}
        args={[0.25, 12, 12]}
        position={[0, 1.5, 0]}
        castShadow
      >
        <meshStandardMaterial color="#ffdbac" />
      </Sphere>

      {/* Cabello */}
      <Sphere args={[0.28, 12, 12]} position={[0, 1.55, 0]}>
        <meshStandardMaterial color="#8b4513" />
      </Sphere>

      {/* Ojos */}
      <Sphere args={[0.03, 8, 8]} position={[-0.08, 1.55, 0.2]}>
        <meshStandardMaterial color="#000" />
      </Sphere>
      <Sphere args={[0.03, 8, 8]} position={[0.08, 1.55, 0.2]}>
        <meshStandardMaterial color="#000" />
      </Sphere>

      {/* Pupilas */}
      <Sphere args={[0.015, 8, 8]} position={[-0.08, 1.55, 0.22]}>
        <meshStandardMaterial color="#fff" />
      </Sphere>
      <Sphere args={[0.015, 8, 8]} position={[0.08, 1.55, 0.22]}>
        <meshStandardMaterial color="#fff" />
      </Sphere>

      {/* Pestañas */}
      <Box args={[0.06, 0.01, 0.02]} position={[-0.08, 1.58, 0.21]}>
        <meshStandardMaterial color="#000" />
      </Box>
      <Box args={[0.06, 0.01, 0.02]} position={[0.08, 1.58, 0.21]}>
        <meshStandardMaterial color="#000" />
      </Box>

      {/* Nariz */}
      <Sphere args={[0.02, 8, 8]} position={[0, 1.48, 0.23]}>
        <meshStandardMaterial color="#ffb6c1" />
      </Sphere>

      {/* Boca */}
      <Box args={[0.1, 0.02, 0.02]} position={[0, 1.35, 0.22]}>
        <meshStandardMaterial color="#8b0000" />
      </Box>

      {/* Orejas */}
      <Sphere args={[0.08, 8, 8]} position={[-0.25, 1.5, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Sphere>
      <Sphere args={[0.08, 8, 8]} position={[0.25, 1.5, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Sphere>

      {/* Brazos con camisa */}
      <Box 
        ref={leftArmRef}
        args={[0.15, 0.8, 0.15]} 
        position={[-0.4, 0.6, 0]}
        castShadow
      >
        <meshStandardMaterial color="#ffffff" />
      </Box>
      <Box 
        ref={rightArmRef}
        args={[0.15, 0.8, 0.15]} 
        position={[0.4, 0.6, 0]}
        castShadow
      >
        <meshStandardMaterial color="#ffffff" />
      </Box>

      {/* Manos */}
      <Sphere args={[0.08, 8, 8]} position={[-0.4, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#ffdbac" />
      </Sphere>
      <Sphere args={[0.08, 8, 8]} position={[0.4, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#ffdbac" />
      </Sphere>

      {/* Dedos */}
      {Array.from({ length: 4 }).map((_, index) => (
        <Cylinder 
          key={`left-${index}`}
          args={[0.01, 0.01, 0.05, 6]} 
          position={[-0.4 - 0.02 * (index + 1), 0.15, 0.02 * (index - 2)]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <meshStandardMaterial color="#ffdbac" />
        </Cylinder>
      ))}

      {Array.from({ length: 4 }).map((_, index) => (
        <Cylinder 
          key={`right-${index}`}
          args={[0.01, 0.01, 0.05, 6]} 
          position={[0.4 + 0.02 * (index + 1), 0.15, 0.02 * (index - 2)]}
          rotation={[0, 0, -Math.PI / 2]}
        >
          <meshStandardMaterial color="#ffdbac" />
        </Cylinder>
      ))}

      {/* Piernas con pantalones */}
      <Box args={[0.2, 0.8, 0.2]} position={[-0.15, -0.2, 0]} castShadow>
        <meshStandardMaterial color="#2c3e50" />
      </Box>
      <Box args={[0.2, 0.8, 0.2]} position={[0.15, -0.2, 0]} castShadow>
        <meshStandardMaterial color="#2c3e50" />
      </Box>

      {/* Zapatos */}
      <Box args={[0.25, 0.1, 0.3]} position={[-0.15, -0.6, 0.05]} castShadow>
        <meshStandardMaterial color="#333" />
      </Box>
      <Box args={[0.25, 0.1, 0.3]} position={[0.15, -0.6, 0.05]} castShadow>
        <meshStandardMaterial color="#333" />
      </Box>

      {/* Cordones de zapatos */}
      <Box args={[0.02, 0.08, 0.02]} position={[-0.15, -0.55, 0.15]}>
        <meshStandardMaterial color="#fff" />
      </Box>
      <Box args={[0.02, 0.08, 0.02]} position={[0.15, -0.55, 0.15]}>
        <meshStandardMaterial color="#fff" />
      </Box>

      {/* Reloj */}
      <Torus args={[0.06, 0.02, 8, 16]} position={[0.45, 0.4, 0]}>
        <meshStandardMaterial color="#gold" />
      </Torus>

      {/* Gafas (si está trabajando) */}
      {developer.isWorking && (
        <group position={[0, 1.55, 0.21]}>
          <Torus args={[0.08, 0.02, 8, 16]} position={[-0.08, 0, 0]}>
            <meshStandardMaterial color="#333" />
          </Torus>
          <Torus args={[0.08, 0.02, 8, 16]} position={[0.08, 0, 0]}>
            <meshStandardMaterial color="#333" />
          </Torus>
          <Box args={[0.16, 0.02, 0.02]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#333" />
          </Box>
        </group>
      )}

      {/* Indicador de estado */}
      <Sphere args={[0.05, 8, 8]} position={[0, 2, 0]}>
        <meshStandardMaterial
          color={getStatusColor()}
          emissive={getStatusColor()}
          emissiveIntensity={0.5}
        />
      </Sphere>

      {/* Nombre flotante */}
      <Text
        position={[0, 2.3, 0]}
        fontSize={0.2}
        color="#fff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="#000"
      >
        {developer.name}
      </Text>

      {/* Rol */}
      <Text
        position={[0, 2.1, 0]}
        fontSize={0.15}
        color="#ccc"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="#000"
      >
        {developer.role}
      </Text>

      {/* Estado de trabajo */}
      <Text
        position={[0, 1.9, 0]}
        fontSize={0.12}
        color={getStatusColor()}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="#000"
      >
        {getStatusText()}
      </Text>

      {/* Tarea actual */}
      <Text
        position={[0, 1.7, 0]}
        fontSize={0.1}
        color="#aaa"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="#000"
        maxWidth={1.5}
      >
        {developer.currentTask}
      </Text>

      {/* Avatar emoji */}
      <Text
        position={[0, 1.3, 0.3]}
        fontSize={0.3}
        anchorX="center"
        anchorY="middle"
      >
        {developer.avatar}
      </Text>

      {/* Efectos de trabajo mejorados */}
      {developer.isWorking && (
        <>
          {/* Partículas de código más complejas */}
          {Array.from({ length: 8 }).map((_, index) => (
            <Sphere
              key={index}
              args={[0.02, 4, 4]}
              position={[
                Math.sin(index * 1.2 + Date.now() * 0.001) * 0.8,
                0.5 + Math.sin(index * 0.8 + Date.now() * 0.002) * 0.5,
                Math.cos(index * 1.2 + Date.now() * 0.001) * 0.8
              ]}
            >
              <meshStandardMaterial
                color="#00ff00"
                emissive="#00ff00"
                emissiveIntensity={0.4}
              />
            </Sphere>
          ))}

          {/* Aura de trabajo mejorada */}
          <Sphere args={[1, 8, 8]} position={[0, 0.6, 0]}>
            <meshStandardMaterial
              color="#00ff00"
              transparent
              opacity={0.15}
              emissive="#00ff00"
              emissiveIntensity={0.2}
            />
          </Sphere>

          {/* Líneas de código flotantes */}
          {Array.from({ length: 3 }).map((_, index) => (
            <Box
              key={`code-${index}`}
              args={[0.3, 0.02, 0.02]}
              position={[
                Math.sin(index * 2 + Date.now() * 0.003) * 0.6,
                0.8 + index * 0.2,
                Math.cos(index * 2 + Date.now() * 0.003) * 0.6
              ]}
            >
              <meshStandardMaterial
                color="#00ff00"
                emissive="#00ff00"
                emissiveIntensity={0.3}
              />
            </Box>
          ))}
        </>
      )}

      {/* Efectos de descanso mejorados */}
      {!developer.isWorking && (
        <>
          {/* Burbujas de descanso más grandes */}
          {Array.from({ length: 5 }).map((_, index) => (
            <Sphere
              key={index}
              args={[0.04, 4, 4]}
              position={[
                Math.sin(index * 2 + Date.now() * 0.0005) * 0.5,
                0.5 + Math.sin(Date.now() * 0.001 + index) * 0.3,
                Math.cos(index * 2 + Date.now() * 0.0005) * 0.5
              ]}
            >
              <meshStandardMaterial
                color="#87ceeb"
                transparent
                opacity={0.7}
              />
            </Sphere>
          ))}

          {/* Aura de descanso */}
          <Sphere args={[0.8, 8, 8]} position={[0, 0.6, 0]}>
            <meshStandardMaterial
              color="#87ceeb"
              transparent
              opacity={0.1}
              emissive="#87ceeb"
              emissiveIntensity={0.1}
            />
          </Sphere>

          {/* Símbolo de descanso */}
          <Text
            position={[0, 1.8, 0.5]}
            fontSize={0.2}
            color="#87ceeb"
            anchorX="center"
            anchorY="middle"
          >
            😴
          </Text>
        </>
      )}

      {/* Efecto de hover */}
      {isHovered && (
        <Sphere args={[1.2, 8, 8]} position={[0, 0.6, 0]}>
          <meshStandardMaterial
            color="#ffff00"
            transparent
            opacity={0.1}
            emissive="#ffff00"
            emissiveIntensity={0.2}
          />
        </Sphere>
      )}
    </group>
  )
}

export default Developer
