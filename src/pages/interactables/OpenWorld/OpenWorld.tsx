import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import Navbar from '../../../components/layout/Navbar'
import Footer from '../../../components/layout/Footer'
import { setupScene, type SceneRef } from './utils/sceneSetup'
import { setupLighting } from './utils/lighting'
import { createGround, createObjects } from './utils/environment'
import { createAnimationLoop } from './utils/animationLoop'
import { setCameraTarget } from './utils/cameraPhysics'
import './OpenWorld.css'

const OpenWorld = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<SceneRef | null>(null)

  useEffect(() => {
    document.title = 'Open World | Ross Goldbaum'
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let sceneData: SceneRef | null = null
    let resizeHandler: (() => void) | null = null

    // Small delay to ensure container has dimensions
    const initScene = () => {
      if (!containerRef.current) return

      sceneData = setupScene(containerRef.current)
      setupLighting(sceneData.scene)
      createGround(sceneData.scene)
      const objects = createObjects(sceneData.scene)
      
      // Adjust camera to look at terrain center
      const initialPosition = new THREE.Vector3(0, 15, 25)
      sceneData.camera.position.copy(initialPosition)
      sceneData.camera.lookAt(0, 0, 0)
      
      // Set camera physics target
      setCameraTarget(sceneData.cameraPhysics, initialPosition)

      // Initial render
      sceneData.renderer.render(sceneData.scene, sceneData.camera)

      // Create animation loop with physics
      const stopAnimation = createAnimationLoop({
        scene: sceneData.scene,
        camera: sceneData.camera,
        renderer: sceneData.renderer,
        controls: sceneData.controls,
        objects: objects,
        cameraPhysics: sceneData.cameraPhysics
      })
      
      // Store stop function for cleanup
      sceneData.stopAnimation = stopAnimation

      // Handle window resize
      resizeHandler = () => {
        if (!containerRef.current || !sceneData) return
        const width = containerRef.current.clientWidth
        const height = containerRef.current.clientHeight
        sceneData.camera.aspect = width / height
        sceneData.camera.updateProjectionMatrix()
        sceneData.renderer.setSize(width, height)
      }

      window.addEventListener('resize', resizeHandler)
      sceneRef.current = sceneData
    }

    // Use requestAnimationFrame to ensure container is ready
    const rafId = requestAnimationFrame(initScene)

    // Cleanup function
    return () => {
      cancelAnimationFrame(rafId)
      if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler)
      }
      if (sceneRef.current) {
        if (sceneRef.current.stopAnimation) {
          sceneRef.current.stopAnimation()
        }
        sceneRef.current.renderer.dispose()
        sceneRef.current.controls.dispose()
        if (sceneRef.current.renderer.domElement.parentNode === container) {
          container.removeChild(sceneRef.current.renderer.domElement)
        }
      }
    }
  }, [])

  return (
    <div className="open-world-page">
      <Navbar />
      <div className="open-world-container">
        <div className="open-world-header">
          <h1>Open World</h1>
          <div className="controls-info">
            <p>Left Click + Drag: Rotate Camera</p>
            <p>Right Click + Drag: Pan Camera</p>
            <p>Scroll: Zoom In/Out</p>
          </div>
        </div>
        <div ref={containerRef} className="webgl-container"></div>
      </div>
      <Footer />
    </div>
  )
}

export default OpenWorld

