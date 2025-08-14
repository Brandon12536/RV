import React from 'react'
import { Box, Sphere, Cylinder } from '@react-three/drei'

const Ground: React.FC = () => {
  return (
    <group>
      {/* Suelo verde con pasto */}
      <Box
        args={[100, 0.1, 100]}
        position={[0, -0.05, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#2d5a27" />
      </Box>

      {/* Textura de pasto */}
      {Array.from({ length: 200 }).map((_, index) => (
        <Box
          key={index}
          args={[0.02, Math.random() * 0.1 + 0.05, 0.02]}
          position={[
            (Math.random() - 0.5) * 100,
            Math.random() * 0.1 + 0.05,
            (Math.random() - 0.5) * 100
          ]}
          rotation={[0, Math.random() * Math.PI, 0]}
        >
          <meshStandardMaterial color="#3a7d34" />
        </Box>
      ))}

      {/* Árboles distribuidos por el terreno */}
      {Array.from({ length: 25 }).map((_, index) => {
        const x = (Math.random() - 0.5) * 80
        const z = (Math.random() - 0.5) * 80
        
        // Evitar árboles cerca de las carreteras
        const nearRoad = Math.abs(x) < 3 || Math.abs(z) < 3
        if (nearRoad) return null
        
        return (
          <group key={index} position={[x, 0, z]}>
            {/* Tronco del árbol */}
            <Cylinder
              args={[0.3, 0.4, 2, 8]}
              position={[0, 1, 0]}
              castShadow
            >
              <meshStandardMaterial color="#8b4513" />
            </Cylinder>
            
            {/* Copa del árbol */}
            <Sphere
              args={[1.5, 8, 8]}
              position={[0, 2.5, 0]}
              castShadow
            >
              <meshStandardMaterial color="#228b22" />
            </Sphere>
            
            {/* Hojas adicionales para más detalle */}
            <Sphere
              args={[1.2, 8, 8]}
              position={[0.3, 2.3, 0.2]}
            >
              <meshStandardMaterial color="#32cd32" />
            </Sphere>
            
            <Sphere
              args={[1.1, 8, 8]}
              position={[-0.2, 2.4, -0.3]}
            >
              <meshStandardMaterial color="#228b22" />
            </Sphere>
            
            <Sphere
              args={[0.9, 8, 8]}
              position={[0.1, 2.8, 0.1]}
            >
              <meshStandardMaterial color="#32cd32" />
            </Sphere>
          </group>
        )
      })}

      {/* Carreteras */}
      {/* Carretera horizontal con aberturas para oficinas */}
      <group>
        {/* Carretera horizontal izquierda */}
        <Box
          args={[40, 0.1, 3]}
          position={[-30, 0, 0]}
          receiveShadow
        >
          <meshStandardMaterial color="#333" />
        </Box>
        
        {/* Carretera horizontal derecha */}
        <Box
          args={[40, 0.1, 3]}
          position={[30, 0, 0]}
          receiveShadow
        >
          <meshStandardMaterial color="#333" />
        </Box>
      </group>

      {/* Carretera vertical con aberturas para oficinas */}
      <group>
        {/* Carretera vertical superior */}
        <Box
          args={[3, 0.1, 40]}
          position={[0, 0, -30]}
          receiveShadow
        >
          <meshStandardMaterial color="#333" />
        </Box>
        
        {/* Carretera vertical inferior */}
        <Box
          args={[3, 0.1, 40]}
          position={[0, 0, 30]}
          receiveShadow
        >
          <meshStandardMaterial color="#333" />
        </Box>
      </group>

      {/* Líneas de la carretera horizontal izquierda */}
      {Array.from({ length: 8 }).map((_, index) => (
        <Box
          key={`h-line-left-${index}`}
          args={[2, 0.11, 0.2]}
          position={[
            -50 + index * 5,
            0,
            0
          ]}
        >
          <meshStandardMaterial color="#fff" />
        </Box>
      ))}

      {/* Líneas de la carretera horizontal derecha */}
      {Array.from({ length: 8 }).map((_, index) => (
        <Box
          key={`h-line-right-${index}`}
          args={[2, 0.11, 0.2]}
          position={[
            10 + index * 5,
            0,
            0
          ]}
        >
          <meshStandardMaterial color="#fff" />
        </Box>
      ))}

      {/* Líneas de la carretera vertical superior */}
      {Array.from({ length: 8 }).map((_, index) => (
        <Box
          key={`v-line-top-${index}`}
          args={[0.2, 0.11, 2]}
          position={[
            0,
            0,
            -50 + index * 5
          ]}
        >
          <meshStandardMaterial color="#fff" />
        </Box>
      ))}

      {/* Líneas de la carretera vertical inferior */}
      {Array.from({ length: 8 }).map((_, index) => (
        <Box
          key={`v-line-bottom-${index}`}
          args={[0.2, 0.11, 2]}
          position={[
            0,
            0,
            10 + index * 5
          ]}
        >
          <meshStandardMaterial color="#fff" />
        </Box>
      ))}

      {/* Bordes de las carreteras */}
      {/* Bordes horizontales izquierdos */}
      <Box args={[40, 0.2, 0.3]} position={[-30, 0.05, 1.5]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[40, 0.2, 0.3]} position={[-30, 0.05, -1.5]}>
        <meshStandardMaterial color="#666" />
      </Box>

      {/* Bordes horizontales derechos */}
      <Box args={[40, 0.2, 0.3]} position={[30, 0.05, 1.5]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[40, 0.2, 0.3]} position={[30, 0.05, -1.5]}>
        <meshStandardMaterial color="#666" />
      </Box>

      {/* Bordes verticales superiores */}
      <Box args={[0.3, 0.2, 40]} position={[1.5, 0.05, -30]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[0.3, 0.2, 40]} position={[-1.5, 0.05, -30]}>
        <meshStandardMaterial color="#666" />
      </Box>

      {/* Bordes verticales inferiores */}
      <Box args={[0.3, 0.2, 40]} position={[1.5, 0.05, 30]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[0.3, 0.2, 40]} position={[-1.5, 0.05, 30]}>
        <meshStandardMaterial color="#666" />
      </Box>

      {/* Aceras para peatones */}
      {/* Acera horizontal superior */}
      <Box
        args={[80, 0.05, 1]}
        position={[0, 0.025, 2.5]}
        receiveShadow
      >
        <meshStandardMaterial color="#888" />
      </Box>

      {/* Acera horizontal inferior */}
      <Box
        args={[80, 0.05, 1]}
        position={[0, 0.025, -2.5]}
        receiveShadow
      >
        <meshStandardMaterial color="#888" />
      </Box>

      {/* Acera vertical derecha */}
      <Box
        args={[1, 0.05, 80]}
        position={[2.5, 0.025, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#888" />
      </Box>

      {/* Acera vertical izquierda */}
      <Box
        args={[1, 0.05, 80]}
        position={[-2.5, 0.025, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#888" />
      </Box>

      {/* Bordes de las aceras */}
      {/* Bordes horizontales */}
      <Box args={[80, 0.1, 0.1]} position={[0, 0.05, 3]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[80, 0.1, 0.1]} position={[0, 0.05, 2]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[80, 0.1, 0.1]} position={[0, 0.05, -2]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[80, 0.1, 0.1]} position={[0, 0.05, -3]}>
        <meshStandardMaterial color="#666" />
      </Box>

      {/* Bordes verticales */}
      <Box args={[0.1, 0.1, 80]} position={[3, 0.05, 0]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[0.1, 0.1, 80]} position={[2, 0.05, 0]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[0.1, 0.1, 80]} position={[-2, 0.05, 0]}>
        <meshStandardMaterial color="#666" />
      </Box>
      <Box args={[0.1, 0.1, 80]} position={[-3, 0.05, 0]}>
        <meshStandardMaterial color="#666" />
      </Box>
    </group>
  )
}

export default Ground
