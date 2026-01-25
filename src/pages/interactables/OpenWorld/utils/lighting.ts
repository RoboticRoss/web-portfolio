import * as THREE from 'three'

export function setupLighting(scene: THREE.Scene): void {
  // Ambient light - slightly warmer for better terrain colors
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
  scene.add(ambientLight)

  // Main directional light (sun)
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0)
  directionalLight.position.set(30, 40, 20)
  directionalLight.castShadow = true
  directionalLight.shadow.mapSize.width = 4096
  directionalLight.shadow.mapSize.height = 4096
  directionalLight.shadow.camera.near = 0.5
  directionalLight.shadow.camera.far = 200
  directionalLight.shadow.camera.left = -100
  directionalLight.shadow.camera.right = 100
  directionalLight.shadow.camera.top = 100
  directionalLight.shadow.camera.bottom = -100
  directionalLight.shadow.bias = -0.0001
  directionalLight.shadow.normalBias = 0.02
  scene.add(directionalLight)

  // Secondary directional light for fill (softer, from opposite side)
  const fillLight = new THREE.DirectionalLight(0x87ceeb, 0.3)
  fillLight.position.set(-20, 20, -15)
  scene.add(fillLight)

  // Hemisphere light for more natural ambient lighting
  const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x90ee90, 0.4)
  scene.add(hemisphereLight)
}





