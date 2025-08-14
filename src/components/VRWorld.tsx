import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { VRButton, XR } from '@react-three/xr'
import Classroom from './Classroom'
import Developer from './Developer'
import Ground from './Ground'
import Skybox from './Skybox'
import TrafficSystem from './TrafficSystem'
import AudioSystem from './AudioSystem'
import Fountain from './Fountain'
import Park from './Park'
import { useVRStore } from '../stores/vrStore'

const VRWorld: React.FC = () => {
  const { rooms, developers, currentRoom } = useVRStore()

  return (
    <>
      {/* Entorno base */}
      <Skybox />
      <Ground />
      
      {/* Sistema de tráfico */}
      <TrafficSystem />

      {/* Fuente funcionando */}
      <Fountain />

      {/* Parque recreativo */}
      <Park />

      {/* Sistema de audio */}
      <AudioSystem isActive={true} />
      
      {/* Salones de clases */}
      {rooms.map((room) => (
        <Classroom
          key={room.id}
          room={room}
          isActive={currentRoom === room.id}
        />
      ))}
      
      {/* Desarrolladores */}
      {developers.map((developer) => (
        <Developer
          key={developer.id}
          developer={developer}
        />
      ))}
      
      {/* Elementos decorativos */}
      <DecorativeElements />
    </>
  )
}

// Componente para elementos decorativos
const DecorativeElements: React.FC = () => {
  return (
    <>
      {/* Árboles y vegetación */}
      <group position={[20, 0, 20]}>
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#2d5a27" />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 4]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>
      </group>
      
      <group position={[-20, 0, 20]}>
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[1.2, 8, 8]} />
          <meshStandardMaterial color="#2d5a27" />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 4]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>
      </group>
      
      {/* Lámparas de calle */}
      <group position={[10, 0, 10]}>
        <mesh position={[0, 3, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 6]} />
          <meshStandardMaterial color="#666" />
        </mesh>
        <mesh position={[0, 6, 0]}>
          <sphereGeometry args={[0.5, 8, 8]} />
          <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
        </mesh>
      </group>
      
      <group position={[-10, 0, 10]}>
        <mesh position={[0, 3, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 6]} />
          <meshStandardMaterial color="#666" />
        </mesh>
        <mesh position={[0, 6, 0]}>
          <sphereGeometry args={[0.5, 8, 8]} />
          <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
        </mesh>
      </group>
      
      {/* Señales de tráfico */}
      <group position={[5, 0, 25]}>
        <mesh position={[0, 2, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 4]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        <mesh position={[0, 4, 0]}>
          <boxGeometry args={[1, 0.8, 0.1]} />
          <meshStandardMaterial color="#ff0000" />
        </mesh>
      </group>
    </>
  )
}

export default VRWorld
