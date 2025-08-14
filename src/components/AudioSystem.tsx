import React, { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useVRStore } from '../stores/vrStore'

interface AudioSystemProps {
  isActive: boolean
}

const AudioSystem: React.FC<AudioSystemProps> = ({ isActive }) => {
  const audioContextRef = useRef<AudioContext | null>(null)
  const ambientSoundRef = useRef<AudioBufferSourceNode | null>(null)
  const musicRef = useRef<AudioBufferSourceNode | null>(null)
  const { currentRoom, developers } = useVRStore()
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [volume, setVolume] = useState(0.2)
  
  // Referencias para audios de carros y fuente
  const carAudioRefs = useRef<{ [key: string]: AudioBufferSourceNode }>({})
  const fountainAudioRef = useRef<AudioBufferSourceNode | null>(null)

  // Inicializar contexto de audio
  useEffect(() => {
    if (typeof window !== 'undefined' && !audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
      // Limpiar audios
      Object.values(carAudioRefs.current).forEach(audio => {
        audio.stop()
      })
      if (fountainAudioRef.current) {
        fountainAudioRef.current.stop()
      }
    }
  }, [])

  // Generar sonido ambiental (viento, pájaros, etc.)
  const generateAmbientSound = () => {
    if (!audioContextRef.current) return

    const audioContext = audioContextRef.current
    const bufferSize = audioContext.sampleRate * 2 // 2 segundos
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      // Generar ruido de viento suavizado
      const noise = (Math.random() - 0.5) * 2
      const envelope = Math.sin(i * 0.0005) * 0.5 + 0.5
      output[i] = noise * envelope * 0.02 * volume
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const gainNode = audioContext.createGain()
    gainNode.gain.value = 0.08 * volume

    source.connect(gainNode)
    gainNode.connect(audioContext.destination)

    ambientSoundRef.current = source
    source.start()
  }

  // Generar música de fondo (ambiente de oficina)
  const generateBackgroundMusic = () => {
    if (!audioContextRef.current) return

    const audioContext = audioContextRef.current
    const bufferSize = audioContext.sampleRate * 4 // 4 segundos
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const time = i / audioContext.sampleRate
      
      // Generar tonos ambientales suaves
      const freq1 = 200 + Math.sin(time * 0.05) * 20 // Tono bajo con variación
      const freq2 = 400 + Math.sin(time * 0.08) * 30 // Tono medio con variación
      
      const wave1 = Math.sin(2 * Math.PI * freq1 * time)
      const wave2 = Math.sin(2 * Math.PI * freq2 * time)
      
      // Envelope para suavizar
      const envelope = Math.sin(time * 0.3) * 0.5 + 0.5
      
      output[i] = (wave1 * 0.2 + wave2 * 0.1) * envelope * 0.01 * volume
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const gainNode = audioContext.createGain()
    gainNode.gain.value = 0.06 * volume

    source.connect(gainNode)
    gainNode.connect(audioContext.destination)

    musicRef.current = source
    source.start()
  }

  // Sonido de teclado (cuando los desarrolladores están trabajando)
  const playKeyboardSound = () => {
    if (!audioContextRef.current || !audioEnabled) return

    const audioContext = audioContextRef.current
    const bufferSize = audioContext.sampleRate * 0.05 // 0.05 segundos
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    const frequency = 3000 + Math.random() * 2000 // Frecuencia aleatoria

    for (let i = 0; i < bufferSize; i++) {
      const time = i / audioContext.sampleRate
      const wave = Math.sin(2 * Math.PI * frequency * time)
      
      // Envelope de ataque y decaimiento
      const envelope = Math.exp(-time * 20)
      
      output[i] = wave * envelope * 0.03 * volume
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.connect(audioContext.destination)
    source.start()
  }

  // Sonido de puerta
  const playDoorSound = () => {
    if (!audioContextRef.current || !audioEnabled) return

    const audioContext = audioContextRef.current
    const bufferSize = audioContext.sampleRate * 0.3 // 0.3 segundos
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const time = i / audioContext.sampleRate
      
      // Frecuencia descendente (como una puerta cerrándose)
      const frequency = 600 * Math.exp(-time * 3)
      const wave = Math.sin(2 * Math.PI * frequency * time)
      
      // Envelope
      const envelope = Math.exp(-time * 4)
      
      output[i] = wave * envelope * 0.15 * volume
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.connect(audioContext.destination)
    source.start()
  }

  // Sonido de interruptor de luz
  const playLightSwitchSound = () => {
    if (!audioContextRef.current || !audioEnabled) return

    const audioContext = audioContextRef.current
    const bufferSize = audioContext.sampleRate * 0.08 // 0.08 segundos
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const time = i / audioContext.sampleRate
      
      // Click del interruptor
      const click = Math.random() > 0.5 ? 1 : -1
      const envelope = Math.exp(-time * 60)
      
      output[i] = click * envelope * 0.12 * volume
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.connect(audioContext.destination)
    source.start()
  }

  // Generar sonido de motor de carro procedural
  const generateCarEngineSound = () => {
    if (!audioContextRef.current) return

    const audioContext = audioContextRef.current
    const bufferSize = audioContext.sampleRate * 2 // 2 segundos
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const time = i / audioContext.sampleRate
      
      // Frecuencia base del motor
      const baseFreq = 80 + Math.sin(time * 0.5) * 20
      const wave1 = Math.sin(2 * Math.PI * baseFreq * time)
      const wave2 = Math.sin(2 * Math.PI * baseFreq * 2 * time) * 0.5
      const wave3 = Math.sin(2 * Math.PI * baseFreq * 3 * time) * 0.3
      
      // Ruido de motor
      const noise = (Math.random() - 0.5) * 2 * 0.1
      
      // Envelope
      const envelope = Math.sin(time * 0.3) * 0.5 + 0.5
      
      output[i] = (wave1 + wave2 + wave3 + noise) * envelope * 0.12 * volume
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const gainNode = audioContext.createGain()
    gainNode.gain.value = 0.16 * volume

    source.connect(gainNode)
    gainNode.connect(audioContext.destination)

    return source
  }

  // Generar sonido de agua de fuente procedural
  const generateFountainWaterSound = () => {
    if (!audioContextRef.current) return

    const audioContext = audioContextRef.current
    const bufferSize = audioContext.sampleRate * 3 // 3 segundos
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const time = i / audioContext.sampleRate
      
      // Frecuencias de agua
      const freq1 = 200 + Math.sin(time * 0.2) * 50
      const freq2 = 400 + Math.sin(time * 0.3) * 100
      const freq3 = 800 + Math.sin(time * 0.4) * 200
      
      const wave1 = Math.sin(2 * Math.PI * freq1 * time) * 0.3
      const wave2 = Math.sin(2 * Math.PI * freq2 * time) * 0.2
      const wave3 = Math.sin(2 * Math.PI * freq3 * time) * 0.1
      
      // Ruido de agua
      const noise = (Math.random() - 0.5) * 2 * 0.2
      
      // Envelope
      const envelope = Math.sin(time * 0.5) * 0.5 + 0.5
      
      output[i] = (wave1 + wave2 + wave3 + noise) * envelope * 0.16 * volume
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const gainNode = audioContext.createGain()
    gainNode.gain.value = 0.2 * volume

    source.connect(gainNode)
    gainNode.connect(audioContext.destination)

    return source
  }

  // Función para calcular distancia entre dos puntos
  const calculateDistance = (pos1: [number, number, number], pos2: [number, number, number]): number => {
    const [x1, y1, z1] = pos1
    const [x2, y2, z2] = pos2
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2)
  }

  // Función para obtener posición de la cámara (aproximada)
  const getCameraPosition = (): [number, number, number] => {
    // Posición aproximada de la cámara (puede ser ajustada según la posición real)
    return [0, 1.6, 5]
  }

  // Función para obtener posiciones de los carros
  const getCarPositions = (): [number, number, number][] => {
    // Obtener posiciones reales desde el TrafficSystem
    if (typeof window !== 'undefined' && (window as any).getCarPositions) {
      return (window as any).getCarPositions()
    }
    
    // Fallback: posiciones aproximadas si no está disponible
    const carPositions: [number, number, number][] = []
    
    // Carros horizontales
    for (let i = 0; i < 8; i++) {
      const x = -40 + (i * 10) + (Math.random() * 5)
      carPositions.push([x, 0, -0.5]) // Carril superior
      carPositions.push([40 - (i * 10) - (Math.random() * 5), 0, 0.5]) // Carril inferior
    }
    
    // Carros verticales
    for (let i = 0; i < 6; i++) {
      const z = -40 + (i * 12) + (Math.random() * 5)
      carPositions.push([-0.5, 0, z]) // Carril izquierdo
      carPositions.push([0.5, 0, 40 - (i * 12) - (Math.random() * 5)]) // Carril derecho
    }
    
    return carPositions
  }

  // Función para obtener posición de la fuente
  const getFountainPosition = (): [number, number, number] => {
    return [15, 0, 15]
  }

  // Iniciar sonidos ambientales
  useEffect(() => {
    if (isActive && audioEnabled) {
      generateAmbientSound()
      generateBackgroundMusic()
    }

    return () => {
      if (ambientSoundRef.current) {
        ambientSoundRef.current.stop()
      }
      if (musicRef.current) {
        musicRef.current.stop()
      }
    }
  }, [isActive, audioEnabled, volume])

  // Reproducir sonidos basados en la actividad y proximidad
  useFrame((state) => {
    if (!audioEnabled) return

    const cameraPosition = getCameraPosition()
    const carPositions = getCarPositions()
    const fountainPosition = getFountainPosition()

    // Audio de carros basado en proximidad
    carPositions.forEach((carPos, index) => {
      const distance = calculateDistance(cameraPosition, carPos)
      const maxDistance = 20 // Distancia máxima para escuchar el carro
      
      if (distance <= maxDistance) {
        const carVolume = Math.max(0, 1 - (distance / maxDistance)) * 0.24 * volume
        const carKey = `car-${index % 4}`
        
        // Crear o actualizar audio de carro
        if (!carAudioRefs.current[carKey]) {
          const carAudio = generateCarEngineSound()
          if (carAudio) {
            carAudioRefs.current[carKey] = carAudio
            carAudio.start()
          }
        }
        
        // Ajustar volumen usando gain node
        const carAudio = carAudioRefs.current[carKey]
        if (carAudio && carAudio.context) {
          const gainNode = carAudio.context.createGain()
          gainNode.gain.value = carVolume
          carAudio.connect(gainNode)
          gainNode.connect(carAudio.context.destination)
        }
      } else {
        // Detener carros lejanos
        const carKey = `car-${index % 4}`
        const carAudio = carAudioRefs.current[carKey]
        if (carAudio) {
          carAudio.stop()
          delete carAudioRefs.current[carKey]
        }
      }
    })

    // Audio de fuente basado en proximidad
    const fountainDistance = calculateDistance(cameraPosition, fountainPosition)
    const maxFountainDistance = 15 // Distancia máxima para escuchar la fuente
    
    if (fountainDistance <= maxFountainDistance) {
      const fountainVolume = Math.max(0, 1 - (fountainDistance / maxFountainDistance)) * 0.32 * volume
      
      if (!fountainAudioRef.current) {
        const fountainAudio = generateFountainWaterSound()
        if (fountainAudio) {
          fountainAudioRef.current = fountainAudio
          fountainAudio.start()
        }
      }
      
      // Ajustar volumen de la fuente
      if (fountainAudioRef.current && fountainAudioRef.current.context) {
        const gainNode = fountainAudioRef.current.context.createGain()
        gainNode.gain.value = fountainVolume
        fountainAudioRef.current.connect(gainNode)
        gainNode.connect(fountainAudioRef.current.context.destination)
      }
    } else {
      // Detener audio de fuente si está lejos
      if (fountainAudioRef.current) {
        fountainAudioRef.current.stop()
        fountainAudioRef.current = null
      }
    }

    // Sonido de teclado aleatorio cuando los desarrolladores están trabajando
    const workingDevelopers = developers.filter(dev => dev.isWorking)
    if (workingDevelopers.length > 0 && Math.random() < 0.005) {
      playKeyboardSound()
    }
  })

  // Control de audio
  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled)
    
    // Detener todos los audios si se desactiva
    if (!audioEnabled) {
      Object.values(carAudioRefs.current).forEach(audio => {
        audio.stop()
      })
      if (fountainAudioRef.current) {
        fountainAudioRef.current.stop()
      }
    }
  }

  const adjustVolume = (newVolume: number) => {
    setVolume(Math.max(0, Math.min(1, newVolume)))
  }

  // Exponer funciones para uso externo
  useEffect(() => {
    // Agregar funciones al objeto window para acceso global
    if (typeof window !== 'undefined') {
      (window as any).playDoorSound = playDoorSound
      ;(window as any).playLightSwitchSound = playLightSwitchSound
      ;(window as any).playKeyboardSound = playKeyboardSound
      ;(window as any).toggleAudio = toggleAudio
      ;(window as any).adjustVolume = adjustVolume
    }
  }, [audioEnabled, volume])

  return null // Este componente no renderiza nada visual
}

export default AudioSystem
