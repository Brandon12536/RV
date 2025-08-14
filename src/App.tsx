import React, { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { VRButton, XR, Controllers, Interactive } from '@react-three/xr'
import { OrbitControls, Environment, Sky } from '@react-three/drei'
import { useVRStore } from './stores/vrStore'
import VRWorld from './components/VRWorld'
import LoadingScreen from './components/LoadingScreen'
import ControlsPanel from './components/ControlsPanel'
import InfoPanel from './components/InfoPanel'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [volume, setVolume] = useState(0.5)
  const { setCurrentRoom } = useVRStore()

  useEffect(() => {
    // Simular tiempo de carga
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleAudioToggle = () => {
    setAudioEnabled(!audioEnabled)
    if (typeof window !== 'undefined' && (window as any).toggleAudio) {
      (window as any).toggleAudio()
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (typeof window !== 'undefined' && (window as any).adjustVolume) {
      (window as any).adjustVolume(newVolume)
    }
  }

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="App">
      <VRButton />
      
      <Canvas
        camera={{ position: [0, 1.6, 5], fov: 75 }}
        shadows
        gl={{ antialias: true }}
      >
        <XR>
          <Controllers />
          
          {/* Iluminación */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          
          {/* Entorno */}
          <Environment preset="sunset" />
          <Sky sunPosition={[100, 20, 100]} />
          
          {/* Mundo VR */}
          <VRWorld />
          
          {/* Sistema de Audio */}
          {/* <AudioSystem isActive={!isLoading} /> */}
          
          {/* Controles de órbita para modo no-VR */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            maxPolarAngle={Math.PI / 2}
          />
        </XR>
      </Canvas>

      {/* UI de controles */}
      <div className="vr-ui">
        <ControlsPanel />
        <InfoPanel />
        
        {/* Panel de control de audio */}
        <div className="audio-controls">
          <div className="audio-control-item">
            <button 
              className={`audio-toggle ${audioEnabled ? 'enabled' : 'disabled'}`}
              onClick={handleAudioToggle}
              title={audioEnabled ? 'Silenciar Audio' : 'Activar Audio'}
            >
              {audioEnabled ? '🔊' : '🔇'}
            </button>
          </div>
          
          <div className="audio-control-item">
            <label htmlFor="volume-slider">Volumen:</label>
            <input
              id="volume-slider"
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={handleVolumeChange}
              disabled={!audioEnabled}
              className="volume-slider"
            />
            <span className="volume-value">{Math.round(volume * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="copyright">
        <p>© 2025 Brandon Pérez R. Todos los derechos reservados.</p>
      </div>
    </div>
  )
}

export default App
