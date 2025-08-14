import { create } from 'zustand'

export interface Developer {
  id: string
  name: string
  role: string
  avatar: string
  isWorking: boolean
  currentTask: string
  position: [number, number, number]
  rotation: [number, number, number]
}

export interface Room {
  id: string
  name: string
  description: string
  position: [number, number, number]
  developers: Developer[]
  capacity: number
  isActive: boolean
}

export interface VRState {
  currentRoom: string | null
  rooms: Room[]
  developers: Developer[]
  isVRMode: boolean
  isLoading: boolean
  setCurrentRoom: (roomId: string | null) => void
  setVRMode: (isVR: boolean) => void
  setLoading: (loading: boolean) => void
  addDeveloper: (developer: Developer) => void
  removeDeveloper: (developerId: string) => void
  updateDeveloper: (developerId: string, updates: Partial<Developer>) => void
  addRoom: (room: Room) => void
  removeRoom: (roomId: string) => void
  updateRoom: (roomId: string, updates: Partial<Room>) => void
}

const initialDevelopers: Developer[] = [
  {
    id: 'dev1',
    name: 'Ana García',
    role: 'Frontend Developer',
    avatar: '👩‍💻',
    isWorking: true,
    currentTask: 'Desarrollando componentes React',
    position: [2, 0, 3],
    rotation: [0, 0, 0]
  },
  {
    id: 'dev2',
    name: 'Carlos López',
    role: 'Backend Developer',
    avatar: '👨‍💻',
    isWorking: true,
    currentTask: 'Optimizando API REST',
    position: [-2, 0, 3],
    rotation: [0, 0, 0]
  },
  {
    id: 'dev3',
    name: 'María Rodríguez',
    role: 'Full Stack Developer',
    avatar: '👩‍💻',
    isWorking: false,
    currentTask: 'Revisando código',
    position: [0, 0, 5],
    rotation: [0, 0, 0]
  },
  {
    id: 'dev4',
    name: 'David Martínez',
    role: 'DevOps Engineer',
    avatar: '👨‍💻',
    isWorking: true,
    currentTask: 'Configurando CI/CD',
    position: [4, 0, 1],
    rotation: [0, 0, 0]
  },
  {
    id: 'dev5',
    name: 'Laura Sánchez',
    role: 'UI/UX Designer',
    avatar: '👩‍🎨',
    isWorking: true,
    currentTask: 'Diseñando interfaces',
    position: [-4, 0, 1],
    rotation: [0, 0, 0]
  }
]

const initialRooms: Room[] = [
  {
    id: 'room1',
    name: 'Sala de Desarrollo Frontend',
    description: 'Espacio dedicado al desarrollo de interfaces de usuario',
    position: [0, 0, 0],
    developers: initialDevelopers.slice(0, 2),
    capacity: 6,
    isActive: true
  },
  {
    id: 'room2',
    name: 'Sala de Desarrollo Backend',
    description: 'Área para desarrollo de APIs y lógica de servidor',
    position: [15, 0, 0],
    developers: initialDevelopers.slice(2, 4),
    capacity: 4,
    isActive: true
  },
  {
    id: 'room3',
    name: 'Sala de Diseño',
    description: 'Espacio creativo para diseño de interfaces',
    position: [-15, 0, 0],
    developers: initialDevelopers.slice(4, 5),
    capacity: 3,
    isActive: true
  },
  {
    id: 'room4',
    name: 'Sala de Reuniones',
    description: 'Área para presentaciones y colaboración',
    position: [0, 0, 15],
    developers: [],
    capacity: 10,
    isActive: false
  }
]

export const useVRStore = create<VRState>((set, get) => ({
  currentRoom: null,
  rooms: initialRooms,
  developers: initialDevelopers,
  isVRMode: false,
  isLoading: false,

  setCurrentRoom: (roomId) => set({ currentRoom: roomId }),
  
  setVRMode: (isVR) => set({ isVRMode: isVR }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  addDeveloper: (developer) => set((state) => ({
    developers: [...state.developers, developer]
  })),
  
  removeDeveloper: (developerId) => set((state) => ({
    developers: state.developers.filter(dev => dev.id !== developerId)
  })),
  
  updateDeveloper: (developerId, updates) => set((state) => ({
    developers: state.developers.map(dev => 
      dev.id === developerId ? { ...dev, ...updates } : dev
    )
  })),
  
  addRoom: (room) => set((state) => ({
    rooms: [...state.rooms, room]
  })),
  
  removeRoom: (roomId) => set((state) => ({
    rooms: state.rooms.filter(room => room.id !== roomId)
  })),
  
  updateRoom: (roomId, updates) => set((state) => ({
    rooms: state.rooms.map(room => 
      room.id === roomId ? { ...room, ...updates } : room
    )
  }))
}))
