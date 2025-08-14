import React from 'react'
import { useVRStore } from '../stores/vrStore'

const ControlsPanel: React.FC = () => {
  const { rooms, currentRoom, setCurrentRoom, isVRMode, setVRMode } = useVRStore()

  const handleRoomChange = (roomId: string) => {
    setCurrentRoom(roomId)
  }

  const handleVRModeToggle = () => {
    setVRMode(!isVRMode)
  }

  return (
    <div className="controls-panel">
      <h3>🎮 Controles</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <h4>🏠 Salones</h4>
        {rooms.map((room) => (
          <button
            key={room.id}
            onClick={() => handleRoomChange(room.id)}
            style={{
              background: currentRoom === room.id ? '#00ff88' : '#333',
              color: currentRoom === room.id ? '#000' : '#fff',
              margin: '2px',
              fontSize: '11px'
            }}
          >
            {room.name}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <h4>🎯 Navegación</h4>
        <p style={{ fontSize: '11px', margin: '5px 0' }}>
          <strong>Mouse:</strong> Rotar vista
        </p>
        <p style={{ fontSize: '11px', margin: '5px 0' }}>
          <strong>WASD:</strong> Mover
        </p>
        <p style={{ fontSize: '11px', margin: '5px 0' }}>
          <strong>Click:</strong> Interactuar
        </p>
      </div>

      <div>
        <h4>🔮 VR</h4>
        <button
          onClick={handleVRModeToggle}
          style={{
            background: isVRMode ? '#ff4444' : '#00ff88',
            color: '#000',
            fontWeight: 'bold'
          }}
        >
          {isVRMode ? 'Salir VR' : 'Entrar VR'}
        </button>
      </div>

      <div style={{ marginTop: '15px', fontSize: '10px', opacity: 0.7 }}>
        <p>💡 Consejo: Usa auriculares para mejor experiencia</p>
      </div>
    </div>
  )
}

export default ControlsPanel
