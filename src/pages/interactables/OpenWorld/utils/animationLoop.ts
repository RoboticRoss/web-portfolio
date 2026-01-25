import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { updateCameraPhysics, type CameraPhysicsState } from './cameraPhysics'

export interface AnimationLoopParams {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  controls: OrbitControls
  objects: THREE.Mesh[]
  cameraPhysics?: CameraPhysicsState
}

let lastTime = 0

export function createAnimationLoop(params: AnimationLoopParams): () => void {
  const { scene, camera, renderer, controls, objects, cameraPhysics } = params
  
  const animate = (currentTime: number) => {
    // Calculate delta time
    const deltaTime = lastTime > 0 ? (currentTime - lastTime) / 1000 : 0.016
    lastTime = currentTime
    
    // Update controls first (handles damping and smoothing)
    controls.update()
    
    // Update camera physics if enabled (applies physics after controls)
    if (cameraPhysics) {
      updateCameraPhysics(cameraPhysics, camera, controls, deltaTime)
    }
    
    // Rotate objects slightly for visual interest
    objects.forEach((obj, index) => {
      obj.rotation.y += 0.005 * (index % 2 === 0 ? 1 : -1)
    })
    
    // Render scene
    renderer.render(scene, camera)
    
    // Continue animation loop
    requestAnimationFrame(animate)
  }
  
  // Start animation loop
  const animationId = requestAnimationFrame(animate)
  
  // Return cleanup function
  return () => {
    cancelAnimationFrame(animationId)
    lastTime = 0
  }
}

