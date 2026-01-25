import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { createCameraPhysics, type CameraPhysicsState } from './cameraPhysics'

export interface SceneRef {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  controls: OrbitControls
  animationId: number
  cameraPhysics: CameraPhysicsState
  stopAnimation?: () => void
}

export function setupScene(container: HTMLElement): SceneRef {
  // Ensure container has dimensions
  const width = container.clientWidth || 800
  const height = container.clientHeight || 600

  // Scene setup
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x87ceeb) // Sky blue
  scene.fog = new THREE.Fog(0x87ceeb, 10, 200)

  // Camera setup
  const camera = new THREE.PerspectiveCamera(
    75,
    width / height,
    0.1,
    1000
  )
  camera.position.set(0, 10, 20)
  camera.lookAt(0, 0, 0)

  // Renderer setup
  const renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: false
  })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  container.appendChild(renderer.domElement)

  // Camera controls with enhanced physics
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.08 // Slightly more damping for smoother feel
  controls.rotateSpeed = 0.5 // Slower rotation for more control
  controls.zoomSpeed = 0.8 // Slightly slower zoom
  controls.panSpeed = 0.8 // Pan speed
  controls.minDistance = 5
  controls.maxDistance = 150
  controls.maxPolarAngle = Math.PI / 2.1 // Prevent going below ground
  controls.enablePan = true
  controls.screenSpacePanning = false // Pan along camera plane
  controls.keyPanSpeed = 7.0
  
  // Fix passive event listener warning for wheel events
  // OrbitControls handles this internally, but we can ensure it's non-passive
  const canvas = renderer.domElement
  const wheelHandler = (e: WheelEvent) => {
    e.preventDefault()
  }
  canvas.addEventListener('wheel', wheelHandler, { passive: false })

  // Initialize camera physics
  const cameraPhysics = createCameraPhysics()
  cameraPhysics.targetPosition.copy(camera.position)

  return { scene, camera, renderer, controls, animationId: 0, cameraPhysics }
}

