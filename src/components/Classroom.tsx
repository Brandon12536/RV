import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Box, Cylinder, Sphere, Plane } from '@react-three/drei'
import { Interactive } from '@react-three/xr'
import { useVRStore } from '../stores/vrStore'
import { Room } from '../stores/vrStore'

interface ClassroomProps {
  room: Room
  isActive: boolean
}

const Classroom: React.FC<ClassroomProps> = ({ room, isActive }) => {
  const groupRef = useRef<THREE.Group>(null)
  const { setCurrentRoom } = useVRStore()
  const [doorOpen, setDoorOpen] = useState(false)
  const [lightsOn, setLightsOn] = useState(true)

  useFrame((state) => {
    if (groupRef.current && isActive) {
      // Animación sutil para la sala activa
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  const handleClick = () => {
    setCurrentRoom(room.id)
  }

  const handleDoorClick = (e: any) => {
    e.stopPropagation()
    setDoorOpen(!doorOpen)
  }

  const handleLightSwitch = (e: any) => {
    e.stopPropagation()
    setLightsOn(!lightsOn)
  }

  return (
    <group
      ref={groupRef}
      position={room.position}
      onClick={handleClick}
    >
      {/* Estructura del salón */}
      <Box
        args={[8, 4, 6]}
        position={[0, 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={isActive ? '#4a90e2' : '#666'}
          transparent
          opacity={0.8}
        />
      </Box>

      {/* Techo */}
      <Box
        args={[8.2, 0.2, 6.2]}
        position={[0, 4.1, 0]}
        castShadow
      >
        <meshStandardMaterial color="#444" />
      </Box>

      {/* Paredes con aberturas para puertas y ventanas */}
      
      {/* Pared frontal con aberturas para puerta central */}
      <group position={[0, 2, 3.1]}>
        {/* Pared superior */}
        <Box args={[8.2, 1.5, 0.2]} position={[0, 1.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior izquierda */}
        <Box args={[3.3, 1.5, 0.2]} position={[-2.45, 0.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior derecha */}
        <Box args={[3.3, 1.5, 0.2]} position={[2.45, 0.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
      </group>

      {/* Pared trasera con aberturas */}
      <group position={[0, 2, -3.1]}>
        {/* Pared superior */}
        <Box args={[8.2, 1.5, 0.2]} position={[0, 1.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior izquierda */}
        <Box args={[3.5, 1.5, 0.2]} position={[-2.35, 0.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior derecha */}
        <Box args={[3.5, 1.5, 0.2]} position={[2.35, 0.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
      </group>

      {/* Pared lateral derecha con aberturas */}
      <group position={[4.1, 2, 0]}>
        {/* Pared superior */}
        <Box args={[0.2, 1.5, 6.2]} position={[0, 1.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior frontal */}
        <Box args={[0.2, 1.5, 2.2]} position={[0, 0.75, 2]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior trasera */}
        <Box args={[0.2, 1.5, 2.2]} position={[0, 0.75, -2]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior central */}
        <Box args={[0.2, 1.5, 1.8]} position={[0, 0.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
      </group>

      {/* Pared lateral izquierda con aberturas */}
      <group position={[-4.1, 2, 0]}>
        {/* Pared superior */}
        <Box args={[0.2, 1.5, 6.2]} position={[0, 1.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior frontal */}
        <Box args={[0.2, 1.5, 2.2]} position={[0, 0.75, 2]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior trasera */}
        <Box args={[0.2, 1.5, 2.2]} position={[0, 0.75, -2]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
        
        {/* Pared inferior central */}
        <Box args={[0.2, 1.5, 1.8]} position={[0, 0.75, 0]} castShadow>
          <meshStandardMaterial color="#555" />
        </Box>
      </group>

      {/* Marco de la puerta exterior */}
      <Box
        args={[0.3, 2.8, 0.2]}
        position={[3.85, 1.4, 0]}
        castShadow
      >
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Puerta funcional */}
      <group 
        position={[3, 1.25, 0]} 
        rotation={[0, doorOpen ? -Math.PI / 3 : 0, 0]}
        onClick={handleDoorClick}
      >
        <Box
          args={[1.4, 2.5, 0.1]}
          castShadow
        >
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Manija de la puerta */}
        <Sphere args={[0.05, 8, 8]} position={[0.6, 0, 0.06]}>
          <meshStandardMaterial color="#gold" />
        </Sphere>
        
        {/* Panel de la puerta */}
        <Box args={[1.2, 2.3, 0.05]} position={[0, 0, 0.03]}>
          <meshStandardMaterial color="#a0522d" />
        </Box>
      </group>

      {/* Puerta frontal exterior */}
      <group position={[0, 1.25, 3.05]}>
        {/* Marco de la puerta frontal */}
        <Box args={[0.3, 2.8, 0.2]} position={[0, 0, 0]} castShadow>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Puerta frontal funcional */}
        <group 
          rotation={[0, doorOpen ? Math.PI / 3 : 0, 0]}
          onClick={handleDoorClick}
        >
          <Box args={[1.4, 2.5, 0.1]} position={[0, 0, 0]} castShadow>
            <meshStandardMaterial color="#8b4513" />
          </Box>
          
          {/* Manija de la puerta frontal */}
          <Sphere args={[0.05, 8, 8]} position={[0, 0, 0.6]}>
            <meshStandardMaterial color="#gold" />
          </Sphere>
          
          {/* Panel de la puerta frontal */}
          <Box args={[1.2, 2.3, 0.05]} position={[0, 0, 0.03]}>
            <meshStandardMaterial color="#a0522d" />
          </Box>
        </group>
      </group>

      {/* Ventanas exteriores en la pared frontal */}
      <group position={[0, 2.5, 3.05]}>
        {/* Marco de la ventana */}
        <Box args={[2.2, 1.7, 0.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[2, 1.5, 0.05]} position={[0, 0, 0.08]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
        
        {/* Divisor de la ventana */}
        <Box args={[0.05, 1.5, 0.1]} position={[0, 0, 0.1]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
      </group>

      {/* Ventanas exteriores en la pared trasera */}
      <group position={[0, 2.5, -3.05]}>
        {/* Marco de la ventana */}
        <Box args={[2.2, 1.7, 0.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[2, 1.5, 0.05]} position={[0, 0, 0.08]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
        
        {/* Divisor de la ventana */}
        <Box args={[0.05, 1.5, 0.1]} position={[0, 0, 0.1]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
      </group>

      {/* Ventanas exteriores en la pared lateral derecha */}
      <group position={[4.05, 2.5, 0]}>
        {/* Marco de la ventana */}
        <Box args={[0.2, 1.7, 2.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[0.05, 1.5, 2]} position={[0.08, 0, 0]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
      </group>

      {/* Ventanas exteriores en la pared lateral izquierda */}
      <group position={[-4.05, 2.5, 0]}>
        {/* Marco de la ventana */}
        <Box args={[0.2, 1.7, 2.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[0.05, 1.5, 2]} position={[-0.08, 0, 0]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
      </group>

      {/* Ventanas adicionales en las paredes laterales */}
      <group position={[4.05, 2.5, 2]}>
        {/* Marco de la ventana */}
        <Box args={[0.2, 1.2, 1.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[0.05, 1, 1]} position={[0.08, 0, 0]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
      </group>

      <group position={[4.05, 2.5, -2]}>
        {/* Marco de la ventana */}
        <Box args={[0.2, 1.2, 1.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[0.05, 1, 1]} position={[0.08, 0, 0]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
      </group>

      <group position={[-4.05, 2.5, 2]}>
        {/* Marco de la ventana */}
        <Box args={[0.2, 1.2, 1.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[0.05, 1, 1]} position={[-0.08, 0, 0]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
      </group>

      <group position={[-4.05, 2.5, -2]}>
        {/* Marco de la ventana */}
        <Box args={[0.2, 1.2, 1.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[0.05, 1, 1]} position={[-0.08, 0, 0]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
      </group>

      {/* Marco de la puerta interior */}
      <Box
        args={[0.3, 2.8, 0.2]}
        position={[3.85, 1.4, 0]}
        castShadow
      >
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Puerta funcional interior */}
      <group 
        position={[3, 1.25, 0]} 
        rotation={[0, doorOpen ? -Math.PI / 3 : 0, 0]}
        onClick={handleDoorClick}
      >
        <Box
          args={[1.4, 2.5, 0.1]}
          castShadow
        >
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Manija de la puerta */}
        <Sphere args={[0.05, 8, 8]} position={[0.6, 0, 0.06]}>
          <meshStandardMaterial color="#gold" />
        </Sphere>
        
        {/* Panel de la puerta */}
        <Box args={[1.2, 2.3, 0.05]} position={[0, 0, 0.03]}>
          <meshStandardMaterial color="#a0522d" />
        </Box>
      </group>

      {/* Ventanas interiores en la pared frontal */}
      <group position={[0, 2.5, 3.05]}>
        {/* Marco de la ventana */}
        <Box args={[2.2, 1.7, 0.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[2, 1.5, 0.05]} position={[0, 0, 0.08]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
        
        {/* Divisor de la ventana */}
        <Box args={[0.05, 1.5, 0.1]} position={[0, 0, 0.1]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
      </group>

      {/* Ventanas interiores en la pared trasera */}
      <group position={[0, 2.5, -3.05]}>
        {/* Marco de la ventana */}
        <Box args={[2.2, 1.7, 0.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[2, 1.5, 0.05]} position={[0, 0, 0.08]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
        
        {/* Divisor de la ventana */}
        <Box args={[0.05, 1.5, 0.1]} position={[0, 0, 0.1]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
      </group>

      {/* Ventana interior lateral */}
      <group position={[4.05, 2.5, 0]}>
        {/* Marco de la ventana */}
        <Box args={[0.2, 1.7, 2.2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8b4513" />
        </Box>
        
        {/* Cristal de la ventana */}
        <Box args={[0.05, 1.5, 2]} position={[0.08, 0, 0]}>
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </Box>
      </group>

      {/* Computadoras de escritorio */}
      {room.developers.map((developer, index) => (
        <ComputerStation
          key={developer.id}
          developer={developer}
          position={[
            -2 + (index % 3) * 2,
            0.5,
            -1 + Math.floor(index / 3) * 2
          ]}
        />
      ))}

      {/* Pizarra */}
      <Box
        args={[6, 2, 0.1]}
        position={[0, 2.5, 2.9]}
        castShadow
      >
        <meshStandardMaterial color="#2c3e50" />
      </Box>

      {/* Marco de la pizarra */}
      <Box args={[6.2, 2.2, 0.15]} position={[0, 2.5, 2.85]}>
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Texto en la pizarra */}
      <Text
        position={[0, 2.5, 2.95]}
        fontSize={0.3}
        color="#fff"
        anchorX="center"
        anchorY="middle"
      >
        {room.name}
      </Text>

      {/* Sillas */}
      {Array.from({ length: room.capacity }).map((_, index) => (
        <Chair
          key={index}
          position={[
            -2.5 + (index % 4) * 1.5,
            0.3,
            -2 + Math.floor(index / 4) * 1.5
          ]}
        />
      ))}

      {/* Sistema de iluminación mejorado */}
      <LightingSystem 
        isActive={isActive} 
        lightsOn={lightsOn}
        onLightSwitch={handleLightSwitch}
      />

      {/* Efectos especiales para sala activa */}
      {isActive && (
        <>
          <Sphere args={[0.1, 8, 8]} position={[0, 4.5, 0]}>
            <meshStandardMaterial
              color="#00ff88"
              emissive="#00ff88"
              emissiveIntensity={0.5}
            />
          </Sphere>
          
          {/* Partículas flotantes */}
          {Array.from({ length: 10 }).map((_, index) => (
            <Sphere
              key={index}
              args={[0.02, 4, 4]}
              position={[
                Math.sin(index * 0.6) * 3,
                1 + Math.sin(index * 0.8) * 2,
                Math.cos(index * 0.6) * 2
              ]}
            >
              <meshStandardMaterial
                color="#00ff88"
                emissive="#00ff88"
                emissiveIntensity={0.3}
              />
            </Sphere>
          ))}
        </>
      )}

      {/* Texto flotante del nombre del salón */}
      <Text
        position={[0, 5, 0]}
        fontSize={0.4}
        color={isActive ? "#00ff88" : "#fff"}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000"
      >
        {room.name}
      </Text>

      {/* Piso de madera */}
      <Box
        args={[8, 0.1, 6]}
        position={[0, -0.05, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#8B4513" />
      </Box>

      {/* Detalles del piso de madera - tablas */}
      {Array.from({ length: 8 }).map((_, index) => (
        <Box
          key={`floor-board-${index}`}
          args={[8, 0.05, 0.6]}
          position={[0, -0.025, -2.5 + index * 0.7]}
          receiveShadow
        >
          <meshStandardMaterial color="#A0522D" />
        </Box>
      ))}

      {/* Bordes del piso */}
      <Box args={[8.2, 0.1, 0.2]} position={[0, -0.05, 3.1]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      <Box args={[8.2, 0.1, 0.2]} position={[0, -0.05, -3.1]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      <Box args={[0.2, 0.1, 6.2]} position={[4.1, -0.05, 0]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      <Box args={[0.2, 0.1, 6.2]} position={[-4.1, -0.05, 0]}>
        <meshStandardMaterial color="#654321" />
      </Box>
    </group>
  )
}

// Sistema de iluminación mejorado
const LightingSystem: React.FC<{
  isActive: boolean
  lightsOn: boolean
  onLightSwitch: (e: any) => void
}> = ({ isActive, lightsOn, onLightSwitch }) => {
  return (
    <group>
      {/* Lámparas de techo */}
      {Array.from({ length: 3 }).map((_, index) => (
        <group key={index} position={[-2 + index * 2, 3.8, 0]}>
          {/* Base de la lámpara */}
          <Cylinder args={[0.3, 0.3, 0.1, 8]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#444" />
          </Cylinder>
          
          {/* Cuerpo de la lámpara */}
          <Cylinder args={[0.1, 0.3, 0.3, 8]} position={[0, -0.2, 0]}>
            <meshStandardMaterial color="#666" />
          </Cylinder>
          
          {/* Foco de la lámpara */}
          <Sphere args={[0.2, 8, 8]} position={[0, -0.4, 0]}>
            <meshStandardMaterial 
              color={lightsOn ? "#ffffaa" : "#666"}
              emissive={lightsOn ? "#ffffaa" : "#000"}
              emissiveIntensity={lightsOn ? 0.8 : 0}
            />
          </Sphere>
          
          {/* Luz puntual */}
          <pointLight
            position={[0, -0.4, 0]}
            intensity={lightsOn ? (isActive ? 2 : 1.5) : 0}
            color="#ffffaa"
            distance={8}
            castShadow
          />
        </group>
      ))}
      
      {/* Interruptor de luz */}
      <group position={[3.5, 1.5, 0]} onClick={onLightSwitch}>
        <Box args={[0.2, 0.3, 0.1]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#333" />
        </Box>
        <Box 
          args={[0.15, 0.2, 0.05]} 
          position={[0, lightsOn ? 0.05 : -0.05, 0.06]}
        >
          <meshStandardMaterial color={lightsOn ? "#00ff00" : "#ff0000"} />
        </Box>
      </group>
      
      {/* Luz ambiental */}
      <ambientLight 
        intensity={lightsOn ? 0.3 : 0.1} 
        color="#ffffff" 
      />
    </group>
  )
}

// Componente para estación de computadora mejorada
const ComputerStation: React.FC<{
  developer: any
  position: [number, number, number]
}> = ({ developer, position }) => {
  return (
    <group position={position}>
      {/* Mesa */}
      <Box args={[1.2, 0.1, 0.8]} position={[0, 0.4, 0]}>
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Monitor */}
      <Box args={[0.8, 0.6, 0.1]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#333" />
      </Box>

      {/* Pantalla */}
      <Box args={[0.7, 0.5, 0.05]} position={[0, 1.2, 0.06]}>
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.3} />
      </Box>

      {/* Base del monitor */}
      <Box args={[0.1, 0.2, 0.1]} position={[0, 0.9, 0]}>
        <meshStandardMaterial color="#333" />
      </Box>

      {/* Teclado */}
      <Box args={[0.6, 0.05, 0.2]} position={[0, 0.45, 0.2]}>
        <meshStandardMaterial color="#222" />
      </Box>

      {/* Mouse */}
      <Box args={[0.1, 0.05, 0.15]} position={[0.3, 0.45, 0.2]}>
        <meshStandardMaterial color="#333" />
      </Box>

      {/* Torre */}
      <Box args={[0.2, 0.4, 0.3]} position={[0.5, 0.6, 0]}>
        <meshStandardMaterial color="#444" />
      </Box>

      {/* Ventilador de la torre */}
      <Cylinder args={[0.08, 0.08, 0.05, 8]} position={[0.5, 0.7, 0.2]}>
        <meshStandardMaterial color="#666" />
      </Cylinder>

      {/* Indicador de actividad */}
      <Sphere args={[0.05, 8, 8]} position={[0.5, 0.8, 0.2]}>
        <meshStandardMaterial
          color={developer.isWorking ? "#00ff00" : "#ff0000"}
          emissive={developer.isWorking ? "#00ff00" : "#ff0000"}
          emissiveIntensity={0.5}
        />
      </Sphere>

      {/* Altavoces */}
      <Box args={[0.15, 0.2, 0.15]} position={[-0.4, 0.5, 0]}>
        <meshStandardMaterial color="#333" />
      </Box>
      <Box args={[0.15, 0.2, 0.15]} position={[0.4, 0.5, 0]}>
        <meshStandardMaterial color="#333" />
      </Box>
    </group>
  )
}

// Componente para silla mejorada
const Chair: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Asiento */}
      <Box args={[0.4, 0.1, 0.4]} position={[0, 0.25, 0]}>
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Respaldo */}
      <Box args={[0.4, 0.6, 0.1]} position={[0, 0.55, -0.15]}>
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Brazos de la silla */}
      <Box args={[0.05, 0.3, 0.4]} position={[0.225, 0.4, 0]}>
        <meshStandardMaterial color="#8b4513" />
      </Box>
      <Box args={[0.05, 0.3, 0.4]} position={[-0.225, 0.4, 0]}>
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Patas de la silla */}
      {Array.from({ length: 4 }).map((_, index) => (
        <Cylinder 
          key={index}
          args={[0.02, 0.02, 0.25, 8]} 
          position={[
            (index % 2 === 0 ? 0.15 : -0.15),
            0.125,
            (index < 2 ? 0.15 : -0.15)
          ]}
        >
          <meshStandardMaterial color="#666" />
        </Cylinder>
      ))}
    </group>
  )
}

export default Classroom
