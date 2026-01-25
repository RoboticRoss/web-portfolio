import * as THREE from 'three'
import { octaveNoise } from './perlinNoise'

export function createGround(scene: THREE.Scene): THREE.Mesh {
  const size = 200
  const segments = 128 // Higher resolution for smoother terrain
  const heightScale = 8 // Maximum height variation

  // Create geometry
  const geometry = new THREE.PlaneGeometry(size, size, segments, segments)
  const vertices = geometry.attributes.position.array as Float32Array

  // Generate heightmap using Perlin noise
  for (let i = 0; i < vertices.length; i += 3) {
    const x = (vertices[i] / size) * 10 // Scale for noise
    const z = (vertices[i + 2] / size) * 10
    
    // Use octave noise for more natural terrain
    const height = octaveNoise(x, z, 5, 0.5, 0.15)
    
    // Apply height with some variation
    vertices[i + 1] = height * heightScale
  }

  // Update normals for proper lighting
  geometry.computeVertexNormals()

  // Create material with vibrant green terrain texture
  const material = new THREE.MeshStandardMaterial({
    color: 0x2d5016, // Base dark green color
    roughness: 0.8,
    metalness: 0.0,
    flatShading: false
  })

  // Add vertex colors for variation - vibrant green tones
  const colors: number[] = []
  const color = new THREE.Color()
  
  for (let i = 0; i < vertices.length; i += 3) {
    const height = vertices[i + 1]
    const normalizedHeight = (height / heightScale + 1) / 2 // 0 to 1
    
    // Vibrant green color gradient with variation
    if (normalizedHeight < 0.3) {
      // Darker green (valleys) - more saturated
      const t = normalizedHeight / 0.3
      color.setRGB(0.1 + t * 0.15, 0.3 + t * 0.25, 0.1 + t * 0.1)
    } else if (normalizedHeight < 0.7) {
      // Medium green (hills) - vibrant
      const t = (normalizedHeight - 0.3) / 0.4
      color.setRGB(0.25 + t * 0.15, 0.55 + t * 0.2, 0.2 + t * 0.1)
    } else {
      // Lighter green (peaks) - bright
      const t = (normalizedHeight - 0.7) / 0.3
      color.setRGB(0.4 + t * 0.1, 0.75 + t * 0.15, 0.3 + t * 0.1)
    }
    
    colors.push(color.r, color.g, color.b)
  }
  
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  material.vertexColors = true

  const terrain = new THREE.Mesh(geometry, material)
  terrain.rotation.x = -Math.PI / 2
  terrain.position.y = 0
  terrain.receiveShadow = true
  terrain.castShadow = true
  terrain.name = 'Terrain'
  scene.add(terrain)

  // Ensure terrain is visible
  terrain.visible = true
  terrain.matrixAutoUpdate = true
  terrain.updateMatrix()

  return terrain
}

// Helper function to get terrain height at a position
function getTerrainHeight(x: number, z: number): number {
  const heightScale = 8
  const height = octaveNoise((x / 200) * 10, (z / 200) * 10, 5, 0.5, 0.15)
  return height * heightScale
}

export function createObjects(scene: THREE.Scene): THREE.Mesh[] {
  const objects: THREE.Mesh[] = []

  // Create some cubes
  for (let i = 0; i < 10; i++) {
    const size = Math.random() * 2 + 1
    const geometry = new THREE.BoxGeometry(size, size, size)
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
      roughness: 0.7,
      metalness: 0.3
    })
    const cube = new THREE.Mesh(geometry, material)
    const x = (Math.random() - 0.5) * 80
    const z = (Math.random() - 0.5) * 80
    const terrainHeight = getTerrainHeight(x, z)
    cube.position.set(x, terrainHeight + size / 2, z)
    cube.castShadow = true
    cube.receiveShadow = true
    scene.add(cube)
    objects.push(cube)
  }

  // Create some spheres
  for (let i = 0; i < 8; i++) {
    const radius = Math.random() * 1.5 + 0.5
    const geometry = new THREE.SphereGeometry(radius, 16, 16)
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(Math.random(), 0.8, 0.5),
      roughness: 0.6,
      metalness: 0.4
    })
    const sphere = new THREE.Mesh(geometry, material)
    const x = (Math.random() - 0.5) * 80
    const z = (Math.random() - 0.5) * 80
    const terrainHeight = getTerrainHeight(x, z)
    sphere.position.set(x, terrainHeight + radius, z)
    sphere.castShadow = true
    sphere.receiveShadow = true
    scene.add(sphere)
    objects.push(sphere)
  }

  // Create some trees (simple cylinders with spheres on top)
  for (let i = 0; i < 20; i++) {
    const treeGroup = new THREE.Group()
    
    // Trunk
    const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.4, 3, 8)
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 })
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
    trunk.position.y = 1.5
    trunk.castShadow = true
    trunk.receiveShadow = true
    treeGroup.add(trunk)

    // Leaves
    const leavesGeometry = new THREE.ConeGeometry(1.5, 2, 8)
    const leavesMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 })
    const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial)
    leaves.position.y = 3.5
    leaves.castShadow = true
    leaves.receiveShadow = true
    treeGroup.add(leaves)

    const x = (Math.random() - 0.5) * 90
    const z = (Math.random() - 0.5) * 90
    const terrainHeight = getTerrainHeight(x, z)
    treeGroup.position.set(x, terrainHeight, z)
    scene.add(treeGroup)
  }

  return objects
}





