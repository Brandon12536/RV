import React from 'react'
import { useVRStore } from '../stores/vrStore'

const InfoPanel: React.FC = () => {
  const { rooms, developers, currentRoom } = useVRStore()

  const currentRoomData = rooms.find(room => room.id === currentRoom)
  const activeDevelopers = developers.filter(dev => dev.isWorking)

  return (
    <div className="info-panel">
      <h3>📊 Información</h3>
      
      {currentRoomData && (
        <div style={{ marginBottom: '15px' }}>
          <h4>🏠 Sala Actual</h4>
          <p style={{ fontSize: '12px', margin: '5px 0' }}>
            <strong>{currentRoomData.name}</strong>
          </p>
          <p style={{ fontSize: '11px', margin: '5px 0', opacity: 0.8 }}>
            {currentRoomData.description}
          </p>
          <p style={{ fontSize: '11px', margin: '5px 0' }}>
            👥 {currentRoomData.developers.length}/{currentRoomData.capacity} desarrolladores
          </p>
        </div>
      )}

      <div style={{ marginBottom: '15px' }}>
        <h4>👥 Estadísticas</h4>
        <p style={{ fontSize: '11px', margin: '5px 0' }}>
          🏢 Salones: {rooms.length}
        </p>
        <p style={{ fontSize: '11px', margin: '5px 0' }}>
          👨‍💻 Desarrolladores: {developers.length}
        </p>
        <p style={{ fontSize: '11px', margin: '5px 0' }}>
          ⚡ Activos: {activeDevelopers.length}
        </p>
      </div>

      <div>
        <h4>🎯 Actividades</h4>
        {activeDevelopers.slice(0, 3).map((dev) => (
          <div key={dev.id} style={{ marginBottom: '5px' }}>
            <p style={{ fontSize: '10px', margin: '2px 0' }}>
              {dev.avatar} <strong>{dev.name}</strong>
            </p>
            <p style={{ fontSize: '9px', margin: '2px 0', opacity: 0.7 }}>
              {dev.currentTask}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '15px', fontSize: '10px', opacity: 0.7 }}>
        <p>🌟 Experiencia inmersiva de programación</p>
        <p>🔗 Conecta con otros desarrolladores</p>
        <p>🚀 Aprende en tiempo real</p>
      </div>
    </div>
  )
}

export default InfoPanel
