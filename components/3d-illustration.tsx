"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function ThreeDIllustration() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Set up scene
    const scene = new THREE.Scene()

    // Set up camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 5

    // Set up renderer with transparency
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setClearColor(0x000000, 0) // transparent background
    containerRef.current.innerHTML = ""
    containerRef.current.appendChild(renderer.domElement)

    // Create a group to hold all objects
    const group = new THREE.Group()
    scene.add(group)

    // Create geometric shapes
    // Cube
    const cubeGeometry = new THREE.BoxGeometry(1.2, 1.2, 1.2)
    const cubeMaterial = new THREE.MeshPhongMaterial({
      color: 0x9c5fff,
      transparent: true,
      opacity: 0.7,
      shininess: 100,
    })
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial)
    cube.position.set(-1, 0, 0)
    group.add(cube)

    // Sphere
    const sphereGeometry = new THREE.SphereGeometry(0.8, 32, 32)
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: 0x5e8fff,
      transparent: true,
      opacity: 0.7,
      shininess: 100,
    })
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
    sphere.position.set(1.2, 0, 0)
    group.add(sphere)

    // Torus
    const torusGeometry = new THREE.TorusGeometry(0.6, 0.2, 16, 100)
    const torusMaterial = new THREE.MeshPhongMaterial({
      color: 0x7c4dff,
      transparent: true,
      opacity: 0.7,
      shininess: 100,
    })
    const torus = new THREE.Mesh(torusGeometry, torusMaterial)
    torus.position.set(0, 1.2, 0)
    torus.rotation.x = Math.PI / 2
    group.add(torus)

    // Cone
    const coneGeometry = new THREE.ConeGeometry(0.6, 1.2, 32)
    const coneMaterial = new THREE.MeshPhongMaterial({
      color: 0x4d8aff,
      transparent: true,
      opacity: 0.7,
      shininess: 100,
    })
    const cone = new THREE.Mesh(coneGeometry, coneMaterial)
    cone.position.set(0, -1.2, 0)
    group.add(cone)

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 1)
    directionalLight1.position.set(1, 1, 1)
    scene.add(directionalLight1)

    const directionalLight2 = new THREE.DirectionalLight(0x9c5fff, 1)
    directionalLight2.position.set(-1, -1, -1)
    scene.add(directionalLight2)

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }
    window.addEventListener("resize", handleResize)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      // Rotate the group
      group.rotation.y += 0.005
      group.rotation.x += 0.002

      // Individual rotations
      cube.rotation.y += 0.01
      sphere.rotation.y += 0.01
      torus.rotation.z += 0.01
      cone.rotation.y += 0.01

      renderer.render(scene, camera)
    }
    animate()

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize)
      scene.clear()
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} className="h-full w-full" />
}
