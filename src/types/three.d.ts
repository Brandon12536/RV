import { Object3D, Mesh, Group } from 'three'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any
      mesh: any
      boxGeometry: any
      sphereGeometry: any
      cylinderGeometry: any
      planeGeometry: any
      meshStandardMaterial: any
      meshBasicMaterial: any
      ambientLight: any
      directionalLight: any
      pointLight: any
      text: any
    }
  }
}

export interface ThreeObject {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
}

export interface VRPosition {
  x: number
  y: number
  z: number
}

export interface VRRotation {
  x: number
  y: number
  z: number
}
