import React, { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Sphere, Text } from '@react-three/drei'
import { useVRStore } from '../stores/vrStore'

interface Car {
  id: string
  position: [number, number, number]
  rotation: [number, number, number]
  speed: number
  color: string
  size: [number, number, number]
  lane: 'horizontal' | 'vertical'
  direction: 1 | -1
}

const TrafficSystem: React.FC = () => {
  const carsRef = useRef<THREE.Group>(null)
  const { currentRoom } = useVRStore()
  
  const initialCars: Car[] = generateInitialCars()

  // Exponer posiciones de carros al sistema de audio
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).getCarPositions = () => {
        if (carsRef.current) {
          return carsRef.current.children.map((car) => [
            car.position.x,
            car.position.y,
            car.position.z
          ] as [number, number, number])
        }
        return []
      }
    }
  }, [])

  // Función para verificar si un carro está dentro de una oficina
  const isCarInOffice = (carPosition: [number, number, number]): boolean => {
    const [x, y, z] = carPosition
    
    // Definir las áreas de las oficinas (coinciden con las posiciones reales del store)
    const officeAreas = [
      // Sala de Desarrollo Frontend (centro) - position: [0, 0, 0]
      { minX: -4, maxX: 4, minZ: -3, maxZ: 3 },
      // Sala de Desarrollo Backend (este) - position: [15, 0, 0]
      { minX: 11, maxX: 19, minZ: -3, maxZ: 3 },
      // Sala de Diseño (oeste) - position: [-15, 0, 0]
      { minX: -19, maxX: -11, minZ: -3, maxZ: 3 },
      // Sala de Reuniones (norte) - position: [0, 0, 15]
      { minX: -4, maxX: 4, minZ: 12, maxZ: 18 }
    ]
    
    return officeAreas.some(area => 
      x >= area.minX && x <= area.maxX && 
      z >= area.minZ && z <= area.maxZ
    )
  }

  useFrame((state) => {
    if (carsRef.current) {
      carsRef.current.children.forEach((car, index) => {
        const carData = initialCars[index]
        if (carData) {
          if (carData.lane === 'horizontal') {
            car.position.x += carData.speed * carData.direction * 0.1
            
            // Mantener el carro siempre en el centro del asfalto
            if (carData.direction === 1) {
              car.position.z = -0.5 // Centro del carril superior del asfalto
            } else {
              car.position.z = 0.5 // Centro del carril inferior del asfalto
            }
            
            // Resetear posición cuando sale del mapa
            if (carData.direction === 1 && car.position.x > 50) {
              car.position.x = -50
            } else if (carData.direction === -1 && car.position.x < -50) {
              car.position.x = 50
            }
          } else {
            car.position.z += carData.speed * carData.direction * 0.1
            
            // Mantener el carro siempre en el centro del asfalto
            if (carData.direction === 1) {
              car.position.x = -0.5 // Centro del carril izquierdo del asfalto
            } else {
              car.position.x = 0.5 // Centro del carril derecho del asfalto
            }
            
            // Resetear posición cuando sale del mapa
            if (carData.direction === 1 && car.position.z > 50) {
              car.position.z = -50
            } else if (carData.direction === -1 && car.position.z < -50) {
              car.position.z = 50
            }
          }
          
          // Ocultar el carro si está dentro de una oficina
          const carPosition: [number, number, number] = [car.position.x, car.position.y, car.position.z]
          if (isCarInOffice(carPosition)) {
            car.visible = false
          } else {
            car.visible = true
          }
        }
      })
    }
  })

  return (
    <>
      <group ref={carsRef}>
        {initialCars.map((car) => (
          <Car key={car.id} car={car} />
        ))}
      </group>
      
      {/* Semáforos */}
      <TrafficLights />
      
      {/* Peatones */}
      <Pedestrians />
      
      {/* Efectos de tráfico */}
      <TrafficEffects />
    </>
  )
}

// Componente de carro
const Car: React.FC<{ car: Car }> = ({ car }) => {
  return (
    <group position={car.position} rotation={car.rotation}>
      {/* Cuerpo principal del carro */}
      <Box args={car.size} position={[0, 0.3, 0]}>
        <meshStandardMaterial color={car.color} />
      </Box>

      {/* Techo del carro */}
      <Box 
        args={[car.size[0] * 0.8, car.size[1] * 0.4, car.size[2] * 0.8]} 
        position={[0, 0.6, 0]}
      >
        <meshStandardMaterial color={car.color} />
      </Box>

      {/* Parabrisas frontal */}
      <Box 
        args={[car.size[0] * 0.7, car.size[1] * 0.3, 0.05]} 
        position={[0, 0.5, car.size[2] * 0.4]}
      >
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </Box>

      {/* Parabrisas trasero */}
      <Box 
        args={[car.size[0] * 0.7, car.size[1] * 0.3, 0.05]} 
        position={[0, 0.5, -car.size[2] * 0.4]}
      >
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </Box>

      {/* Ventanas laterales */}
      <Box 
        args={[0.05, car.size[1] * 0.3, car.size[2] * 0.6]} 
        position={[car.size[0] * 0.4, 0.5, 0]}
      >
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </Box>

      <Box 
        args={[0.05, car.size[1] * 0.3, car.size[2] * 0.6]} 
        position={[-car.size[0] * 0.4, 0.5, 0]}
      >
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </Box>

      {/* Llantas */}
      <Wheel position={[car.size[0] * 0.3, 0.2, car.size[2] * 0.3]} />
      <Wheel position={[-car.size[0] * 0.3, 0.2, car.size[2] * 0.3]} />
      <Wheel position={[car.size[0] * 0.3, 0.2, -car.size[2] * 0.3]} />
      <Wheel position={[-car.size[0] * 0.3, 0.2, -car.size[2] * 0.3]} />

      {/* Luces delanteras */}
      <Sphere args={[0.1, 8, 8]} position={[car.size[0] * 0.45, 0.3, car.size[2] * 0.2]}>
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
      </Sphere>
      <Sphere args={[0.1, 8, 8]} position={[car.size[0] * 0.45, 0.3, -car.size[2] * 0.2]}>
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
      </Sphere>

      {/* Luces traseras */}
      <Sphere args={[0.08, 8, 8]} position={[-car.size[0] * 0.45, 0.3, car.size[2] * 0.2]}>
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.3} />
      </Sphere>
      <Sphere args={[0.08, 8, 8]} position={[-car.size[0] * 0.45, 0.3, -car.size[2] * 0.2]}>
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.3} />
      </Sphere>

      {/* Parachoques */}
      <Box 
        args={[0.1, 0.1, car.size[2] * 0.9]} 
        position={[car.size[0] * 0.5, 0.1, 0]}
      >
        <meshStandardMaterial color="#333" />
      </Box>

      <Box 
        args={[0.1, 0.1, car.size[2] * 0.9]} 
        position={[-car.size[0] * 0.5, 0.1, 0]}
      >
        <meshStandardMaterial color="#333" />
      </Box>

      {/* Escape */}
      <Box 
        args={[0.2, 0.1, 0.05]} 
        position={[-car.size[0] * 0.6, 0.05, 0]}
      >
        <meshStandardMaterial color="#666" />
      </Box>

      {/* Efectos de escape */}
      <ExhaustEffect position={[-car.size[0] * 0.7, 0.05, 0]} />
    </group>
  )
}

// Componente de llanta
const Wheel: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Llanta */}
      <Sphere args={[0.2, 8, 8]}>
        <meshStandardMaterial color="#333" />
      </Sphere>
      
      {/* Rin */}
      <Sphere args={[0.15, 8, 8]}>
        <meshStandardMaterial color="#666" />
      </Sphere>
      
      {/* Tapacubos */}
      <Sphere args={[0.1, 8, 8]}>
        <meshStandardMaterial color="#999" />
      </Sphere>
    </group>
  )
}

// Componente de semáforo
const TrafficLight: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Poste del semáforo */}
      <Box args={[0.1, 3, 0.1]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#333" />
      </Box>
      
      {/* Caja del semáforo */}
      <Box args={[0.3, 0.8, 0.2]} position={[0, 2.5, 0]}>
        <meshStandardMaterial color="#222" />
      </Box>
      
      {/* Luces del semáforo */}
      <Sphere args={[0.08, 8, 8]} position={[0, 2.7, 0]}>
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </Sphere>
      <Sphere args={[0.08, 8, 8]} position={[0, 2.5, 0]}>
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.3} />
      </Sphere>
      <Sphere args={[0.08, 8, 8]} position={[0, 2.3, 0]}>
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </Sphere>
    </group>
  )
}

// Componente de peatón
const Pedestrian: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Cabeza */}
      <Sphere args={[0.15, 8, 8]} position={[0, 1.7, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Sphere>
      
      {/* Cuerpo */}
      <Box args={[0.3, 0.8, 0.2]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#4a90e2" />
      </Box>
      
      {/* Brazos */}
      <Box args={[0.1, 0.6, 0.1]} position={[0.2, 1.3, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Box>
      <Box args={[0.1, 0.6, 0.1]} position={[-0.2, 1.3, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Box>
      
      {/* Piernas */}
      <Box args={[0.1, 0.6, 0.1]} position={[0.1, 0.7, 0]}>
        <meshStandardMaterial color="#2c3e50" />
      </Box>
      <Box args={[0.1, 0.6, 0.1]} position={[-0.1, 0.7, 0]}>
        <meshStandardMaterial color="#2c3e50" />
      </Box>
    </group>
  )
}

// Componente de efectos de tráfico
const TrafficEffects: React.FC = () => {
  return (
    <group>
      {/* Efectos de polvo en las carreteras */}
      {Array.from({ length: 10 }).map((_, index) => (
        <Sphere
          key={index}
          args={[0.1, 4, 4]}
          position={[
            (Math.random() - 0.5) * 100,
            0.1,
            (Math.random() - 0.5) * 100
          ]}
        >
          <meshStandardMaterial color="#ccc" transparent opacity={0.3} />
        </Sphere>
      ))}
    </group>
  )
}

// Componente de efecto de escape
const ExhaustEffect: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {Array.from({ length: 3 }).map((_, index) => (
        <Sphere
          key={index}
          args={[0.05, 4, 4]}
          position={[index * 0.1, 0, 0]}
        >
          <meshStandardMaterial color="#666" transparent opacity={0.5} />
        </Sphere>
      ))}
    </group>
  )
}

// Componente de semáforos
const TrafficLights: React.FC = () => {
  const trafficLightPositions: [number, number, number][] = [
    [0, 0, 3], // Semáforo en la intersección
    [0, 0, -3], // Semáforo en la intersección
    [3, 0, 0], // Semáforo en la intersección
    [-3, 0, 0], // Semáforo en la intersección
  ]

  return (
    <group>
      {trafficLightPositions.map((position, index) => (
        <TrafficLight key={index} position={position} />
      ))}
    </group>
  )
}

// Componente de peatones
const Pedestrians: React.FC = () => {
  const pedestriansRef = useRef<THREE.Group>(null)
  
  // Posiciones de las aceras (fuera de las carreteras)
  const sidewalkPositions: [number, number, number][] = [
    [8, 0, 2],    // Acera derecha superior
    [-8, 0, -2],  // Acera izquierda inferior
    [2, 0, 8],    // Acera superior derecha
    [-2, 0, -8],  // Acera inferior izquierda
  ]

  useFrame((state) => {
    if (pedestriansRef.current) {
      pedestriansRef.current.children.forEach((pedestrian, index) => {
        // Animación de caminar - movimiento sutil hacia adelante y atrás
        const walkSpeed = 0.02
        const walkDistance = 3
        
        if (index === 0) {
          // Peatón en acera horizontal superior
          pedestrian.position.x += walkSpeed
          if (pedestrian.position.x > 15) pedestrian.position.x = 5
          if (pedestrian.position.x < 5) pedestrian.position.x = 15
        } else if (index === 1) {
          // Peatón en acera horizontal inferior
          pedestrian.position.x -= walkSpeed
          if (pedestrian.position.x < -15) pedestrian.position.x = -5
          if (pedestrian.position.x > -5) pedestrian.position.x = -15
        } else if (index === 2) {
          // Peatón en acera vertical derecha
          pedestrian.position.z += walkSpeed
          if (pedestrian.position.z > 15) pedestrian.position.z = 5
          if (pedestrian.position.z < 5) pedestrian.position.z = 15
        } else if (index === 3) {
          // Peatón en acera vertical izquierda
          pedestrian.position.z -= walkSpeed
          if (pedestrian.position.z < -15) pedestrian.position.z = -5
          if (pedestrian.position.z > -5) pedestrian.position.z = -15
        }
        
        // Animación sutil de balanceo al caminar
        pedestrian.rotation.y = Math.sin(state.clock.elapsedTime * 2 + index) * 0.1
      })
    }
  })

  return (
    <group ref={pedestriansRef}>
      {sidewalkPositions.map((position, index) => (
        <Pedestrian key={index} position={position} />
      ))}
    </group>
  )
}

// Función para generar carros iniciales
const generateInitialCars = (): Car[] => {
  const cars: Car[] = []
  const carColors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff8800', '#8800ff']
  
  // Carros en carretera horizontal (carril superior)
  for (let i = 0; i < 4; i++) {
    const direction = 1 // Todos van hacia la derecha
    const speed = Math.random() * 0.5 + 0.5
    const color = carColors[Math.floor(Math.random() * carColors.length)]
    
    cars.push({
      id: `car-h-up-${i}`,
      position: [
        -40 + (i * 20) + (Math.random() * 10),
        0,
        -0.5 // Centro del carril superior del asfalto
      ] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number], // Orientación hacia adelante
      speed,
      color,
      size: [1.5, 0.4, 0.8] as [number, number, number], // Changed dimensions for correct orientation
      lane: 'horizontal',
      direction: direction as 1 | -1
    })
  }
  
  // Carros en carretera horizontal (carril inferior)
  for (let i = 0; i < 4; i++) {
    const direction = -1 // Todos van hacia la izquierda
    const speed = Math.random() * 0.5 + 0.5
    const color = carColors[Math.floor(Math.random() * carColors.length)]
    
    cars.push({
      id: `car-h-down-${i}`,
      position: [
        40 - (i * 20) - (Math.random() * 10),
        0,
        0.5 // Centro del carril inferior del asfalto
      ] as [number, number, number],
      rotation: [0, Math.PI, 0] as [number, number, number], // Orientación hacia atrás
      speed,
      color,
      size: [1.5, 0.4, 0.8] as [number, number, number], // Changed dimensions for correct orientation
      lane: 'horizontal',
      direction: direction as 1 | -1
    })
  }
  
  // Carros en carretera vertical (carril izquierdo)
  for (let i = 0; i < 3; i++) {
    const direction = 1 // Todos van hacia adelante
    const speed = Math.random() * 0.5 + 0.5
    const color = carColors[Math.floor(Math.random() * carColors.length)]
    
    cars.push({
      id: `car-v-left-${i}`,
      position: [
        -0.5, // Centro del carril izquierdo del asfalto
        0,
        -40 + (i * 25) + (Math.random() * 10)
      ] as [number, number, number],
      rotation: [0, Math.PI / 2, 0] as [number, number, number], // Orientación hacia la derecha
      speed,
      color,
      size: [1.5, 0.4, 0.8] as [number, number, number], // Changed dimensions for correct orientation
      lane: 'vertical',
      direction: direction as 1 | -1
    })
  }
  
  // Carros en carretera vertical (carril derecho)
  for (let i = 0; i < 3; i++) {
    const direction = -1 // Todos van hacia atrás
    const speed = Math.random() * 0.5 + 0.5
    const color = carColors[Math.floor(Math.random() * carColors.length)]
    
    cars.push({
      id: `car-v-right-${i}`,
      position: [
        0.5, // Centro del carril derecho del asfalto
        0,
        40 - (i * 25) - (Math.random() * 10)
      ] as [number, number, number],
      rotation: [0, -Math.PI / 2, 0] as [number, number, number], // Orientación hacia la izquierda
      speed,
      color,
      size: [1.5, 0.4, 0.8] as [number, number, number], // Changed dimensions for correct orientation
      lane: 'vertical',
      direction: direction as 1 | -1
    })
  }
  
  return cars
}

export default TrafficSystem
