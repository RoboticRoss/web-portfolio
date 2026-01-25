import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export interface CameraRigidbody {
  velocity: THREE.Vector3
  acceleration: THREE.Vector3
  mass: number
  damping: number
  maxSpeed: number
}

export interface CameraPhysicsState {
  rigidbody: CameraRigidbody
  targetPosition: THREE.Vector3
  targetRotation: { azimuth: number; polar: number }
  isMoving: boolean
  lastPosition?: THREE.Vector3
}

const DEFAULT_RIGIDBODY: CameraRigidbody = {
  velocity: new THREE.Vector3(0, 0, 0),
  acceleration: new THREE.Vector3(0, 0, 0),
  mass: 1.0,
  damping: 0.85, // Air resistance
  maxSpeed: 50.0
}

export function createCameraPhysics(): CameraPhysicsState {
  return {
    rigidbody: { ...DEFAULT_RIGIDBODY },
    targetPosition: new THREE.Vector3(0, 15, 25),
    targetRotation: { azimuth: 0, polar: Math.PI / 4 },
    isMoving: false
  }
}

export function updateCameraPhysics(
  physicsState: CameraPhysicsState,
  camera: THREE.PerspectiveCamera,
  controls: OrbitControls,
  deltaTime: number
): void {
  const { rigidbody, targetPosition } = physicsState

  // Calculate velocity from position change (momentum from controls)
  const currentPosition = camera.position.clone()
  const lastPosition = physicsState.lastPosition || currentPosition.clone()
  
  // Calculate velocity based on movement
  const positionDelta = currentPosition.clone().sub(lastPosition)
  const velocityFromMovement = positionDelta.divideScalar(deltaTime || 0.016)
  
  // Blend physics velocity with movement velocity (momentum)
  rigidbody.velocity.lerp(velocityFromMovement, 0.3)
  
  // Apply damping to velocity (air resistance)
  rigidbody.velocity.multiplyScalar(rigidbody.damping)
  
  // Clamp velocity to max speed
  if (rigidbody.velocity.length() > rigidbody.maxSpeed) {
    rigidbody.velocity.normalize().multiplyScalar(rigidbody.maxSpeed)
  }
  
  // Apply physics-based movement if there's significant velocity
  if (rigidbody.velocity.length() > 0.01) {
    const physicsMovement = rigidbody.velocity.clone().multiplyScalar(deltaTime)
    const newPosition = currentPosition.clone().add(physicsMovement)
    camera.position.copy(newPosition)
    physicsState.isMoving = true
  } else {
    physicsState.isMoving = false
  }
  
  // Store current position for next frame
  physicsState.lastPosition = currentPosition.clone()
  
  // Update acceleration for next frame
  rigidbody.acceleration.multiplyScalar(0.9) // Decay acceleration
}

export function applyCameraForce(
  physicsState: CameraPhysicsState,
  force: THREE.Vector3
): void {
  const { rigidbody } = physicsState
  const acceleration = force.clone().divideScalar(rigidbody.mass)
  rigidbody.acceleration.add(acceleration)
  rigidbody.velocity.add(acceleration.clone().multiplyScalar(0.016)) // Apply immediately
}

export function setCameraTarget(
  physicsState: CameraPhysicsState,
  position: THREE.Vector3
): void {
  physicsState.targetPosition.copy(position)
}

