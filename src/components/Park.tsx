import React from 'react'
import { Box, Sphere, Cylinder } from '@react-three/drei'

const Park: React.FC = () => {
  return (
    <group position={[-15, 0, 15]}>
      {/* Área del parque - pasto más verde */}
      <Box
        args={[20, 0.05, 20]}
        position={[0, 0.025, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#2E7D32" />
      </Box>

      {/* Bancas del parque */}
      {/* Banca 1 */}
      <group position={[-5, 0, 5]}>
        {/* Asiento */}
        <Box args={[2, 0.2, 0.6]} position={[0, 0.6, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
        {/* Respaldo */}
        <Box args={[2, 0.8, 0.1]} position={[0, 1.1, -0.25]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
        {/* Patas */}
        <Box args={[0.1, 0.6, 0.1]} position={[-0.8, 0.3, 0]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        <Box args={[0.1, 0.6, 0.1]} position={[0.8, 0.3, 0]}>
          <meshStandardMaterial color="#654321" />
        </Box>
      </group>

      {/* Banca 2 */}
      <group position={[5, 0, -5]}>
        {/* Asiento */}
        <Box args={[2, 0.2, 0.6]} position={[0, 0.6, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
        {/* Respaldo */}
        <Box args={[2, 0.8, 0.1]} position={[0, 1.1, -0.25]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
        {/* Patas */}
        <Box args={[0.1, 0.6, 0.1]} position={[-0.8, 0.3, 0]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        <Box args={[0.1, 0.6, 0.1]} position={[0.8, 0.3, 0]}>
          <meshStandardMaterial color="#654321" />
        </Box>
      </group>

      {/* Mesa de picnic */}
      <group position={[0, 0, 0]}>
        {/* Mesa */}
        <Box args={[1.5, 0.1, 1.5]} position={[0, 0.8, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
        {/* Patas */}
        <Box args={[0.1, 0.8, 0.1]} position={[-0.6, 0.4, -0.6]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[0.6, 0.4, -0.6]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[-0.6, 0.4, 0.6]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[0.6, 0.4, 0.6]}>
          <meshStandardMaterial color="#654321" />
        </Box>
      </group>

      {/* Columpio */}
      <group position={[-8, 0, -8]}>
        {/* Poste izquierdo */}
        <Cylinder args={[0.1, 0.1, 3, 8]} position={[-0.5, 1.5, 0]}>
          <meshStandardMaterial color="#654321" />
        </Cylinder>
        {/* Poste derecho */}
        <Cylinder args={[0.1, 0.1, 3, 8]} position={[0.5, 1.5, 0]}>
          <meshStandardMaterial color="#654321" />
        </Cylinder>
        {/* Barra superior */}
        <Box args={[1.2, 0.1, 0.1]} position={[0, 2.8, 0]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        {/* Asiento del columpio */}
        <Box args={[0.8, 0.1, 0.4]} position={[0, 1.2, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
        {/* Cuerdas */}
        <Box args={[0.02, 1.5, 0.02]} position={[-0.3, 2.05, 0]}>
          <meshStandardMaterial color="#654321" />
        </Box>
        <Box args={[0.02, 1.5, 0.02]} position={[0.3, 2.05, 0]}>
          <meshStandardMaterial color="#654321" />
        </Box>
      </group>

      {/* Tobogán */}
      <group position={[8, 0, -8]}>
        {/* Base */}
        <Box args={[1, 0.2, 1]} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#4CAF50" />
        </Box>
        {/* Escalera */}
        <Box args={[0.8, 1.5, 0.1]} position={[0, 0.95, -0.4]}>
          <meshStandardMaterial color="#4CAF50" />
        </Box>
        {/* Tobogán */}
        <Box args={[0.6, 0.1, 2]} position={[0, 0.8, 0.5]} rotation={[0.3, 0, 0]}>
          <meshStandardMaterial color="#4CAF50" />
        </Box>
        {/* Barandilla */}
        <Box args={[0.8, 0.05, 0.05]} position={[0, 1.6, -0.4]}>
          <meshStandardMaterial color="#4CAF50" />
        </Box>
      </group>

      {/* Árboles del parque */}
      {Array.from({ length: 6 }).map((_, index) => {
        const angle = (index / 6) * Math.PI * 2
        const radius = 8
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        
        return (
          <group key={index} position={[x, 0, z]}>
            {/* Tronco */}
            <Cylinder args={[0.3, 0.4, 2, 8]} position={[0, 1, 0]}>
              <meshStandardMaterial color="#8B4513" />
            </Cylinder>
            {/* Copa */}
            <Sphere args={[1.2, 8, 8]} position={[0, 2.5, 0]}>
              <meshStandardMaterial color="#4CAF50" />
            </Sphere>
          </group>
        )
      })}

      {/* Flores */}
      {Array.from({ length: 15 }).map((_, index) => {
        const x = (Math.random() - 0.5) * 16
        const z = (Math.random() - 0.5) * 16
        
        return (
          <group key={index} position={[x, 0, z]}>
            {/* Tallo */}
            <Cylinder args={[0.02, 0.02, 0.3, 4]} position={[0, 0.15, 0]}>
              <meshStandardMaterial color="#4CAF50" />
            </Cylinder>
            {/* Flor */}
            <Sphere args={[0.1, 6, 6]} position={[0, 0.35, 0]}>
              <meshStandardMaterial color={['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'][Math.floor(Math.random() * 5)]} />
            </Sphere>
          </group>
        )
      })}

      {/* Letrero del parque */}
      <group position={[0, 0, 8]}>
        {/* Poste */}
        <Cylinder args={[0.1, 0.1, 2, 8]} position={[0, 1, 0]}>
          <meshStandardMaterial color="#654321" />
        </Cylinder>
        {/* Letrero */}
        <Box args={[2, 0.8, 0.1]} position={[0, 2.2, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
      </group>
    </group>
  )
}

export default Park
