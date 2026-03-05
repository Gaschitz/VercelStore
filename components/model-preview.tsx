"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader"
import { STLLoader } from "three/examples/jsm/loaders/STLLoader"
import { ColladaLoader } from "three/examples/jsm/loaders/ColladaLoader"
import { PLYLoader } from "three/examples/jsm/loaders/PLYLoader"

interface ModelPreviewProps {
  file: File
}

export function ModelPreview({ file }: ModelPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!containerRef.current) return

    // Set up scene
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0a0a1a)

    // Add fog for depth
    scene.fog = new THREE.Fog(0x0a0a1a, 5, 15)

    // Set up camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 5

    // Set up renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    containerRef.current.innerHTML = ""
    containerRef.current.appendChild(renderer.domElement)

    // Add lights
    const ambientLight = new THREE.AmbientLight(0x6e6eff, 0.5)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
    directionalLight.position.set(5, 5, 5)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 1024
    directionalLight.shadow.mapSize.height = 1024
    scene.add(directionalLight)

    // Add a purple point light
    const purpleLight = new THREE.PointLight(0x9c5fff, 1, 10)
    purpleLight.position.set(-2, 1, 2)
    scene.add(purpleLight)

    // Add a blue point light
    const blueLight = new THREE.PointLight(0x5e8fff, 1, 10)
    blueLight.position.set(2, -1, -2)
    scene.add(blueLight)

    // Add grid helper with custom colors
    const gridHelper = new THREE.GridHelper(10, 20, 0x8a5fff, 0x444499)
    gridHelper.position.y = -1
    scene.add(gridHelper)

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.25
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.5

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }
    window.addEventListener("resize", handleResize)

    // Load the model based on file extension
    const fileURL = URL.createObjectURL(file)
    const fileExtension = file.name.split(".").pop()?.toLowerCase()

    let loader: any

    switch (fileExtension) {
      case "obj":
        loader = new OBJLoader()
        break
      case "gltf":
      case "glb":
        loader = new GLTFLoader()
        break
      case "fbx":
        loader = new FBXLoader()
        break
      case "stl":
        loader = new STLLoader()
        break
      case "dae":
        loader = new ColladaLoader()
        break
      case "ply":
        loader = new PLYLoader()
        break
      default:
        setError(`Unsupported file format: ${fileExtension}`)
        setIsLoading(false)
        return
    }

    // For demonstration purposes, we'll use a sample model
    // In a real app, you would load the actual file
    loader.load(
      "/assets/3d/duck.glb", // Using the sample duck model for preview
      (object: any) => {
        setIsLoading(false)

        // Different loaders return different object structures
        if (fileExtension === "gltf" || fileExtension === "glb") {
          scene.add(object.scene)

          // Auto-fit camera to model
          const box = new THREE.Box3().setFromObject(object.scene)
          const center = box.getCenter(new THREE.Vector3())
          const size = box.getSize(new THREE.Vector3())

          const maxDim = Math.max(size.x, size.y, size.z)
          const fov = camera.fov * (Math.PI / 180)
          const cameraDistance = maxDim / (2 * Math.tan(fov / 2))

          camera.position.set(center.x, center.y, center.z + cameraDistance * 1.5)
          camera.lookAt(center)

          // Update controls target
          controls.target.copy(center)
        } else if (fileExtension === "stl" || fileExtension === "ply") {
          // STL and PLY loaders return geometry
          const material = new THREE.MeshStandardMaterial({
            color: 0x9c5fff,
            metalness: 0.2,
            roughness: 0.3,
            envMapIntensity: 1.0,
          })
          const mesh = new THREE.Mesh(object, material)
          mesh.castShadow = true
          mesh.receiveShadow = true
          scene.add(mesh)

          // Auto-fit camera
          const box = new THREE.Box3().setFromObject(mesh)
          const center = box.getCenter(new THREE.Vector3())
          const size = box.getSize(new THREE.Vector3())

          const maxDim = Math.max(size.x, size.y, size.z)
          const fov = camera.fov * (Math.PI / 180)
          const cameraDistance = maxDim / (2 * Math.tan(fov / 2))

          camera.position.set(center.x, center.y, center.z + cameraDistance * 1.5)
          camera.lookAt(center)

          // Update controls target
          controls.target.copy(center)
        } else {
          // OBJ, FBX, DAE
          scene.add(object)

          // Auto-fit camera
          const box = new THREE.Box3().setFromObject(object)
          const center = box.getCenter(new THREE.Vector3())
          const size = box.getSize(new THREE.Vector3())

          const maxDim = Math.max(size.x, size.y, size.z)
          const fov = camera.fov * (Math.PI / 180)
          const cameraDistance = maxDim / (2 * Math.tan(fov / 2))

          camera.position.set(center.x, center.y, center.z + cameraDistance * 1.5)
          camera.lookAt(center)

          // Update controls target
          controls.target.copy(center)
        }
      },
      (xhr: ProgressEvent) => {
        // Progress callback
      },
      (error: ErrorEvent) => {
        console.error("Error loading model:", error)
        setError("Failed to load the 3D model. Please try a different file.")
        setIsLoading(false)
      },
    )

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      controls.update()

      // Animate lights
      const time = Date.now() * 0.001
      purpleLight.position.x = Math.sin(time * 0.7) * 3
      purpleLight.position.z = Math.cos(time * 0.5) * 3

      blueLight.position.x = Math.cos(time * 0.3) * 3
      blueLight.position.z = Math.sin(time * 0.5) * 3

      renderer.render(scene, camera)
    }
    animate()

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize)
      scene.clear()
      renderer.dispose()
      URL.revokeObjectURL(fileURL)
    }
  }, [file])

  return (
    <div ref={containerRef} className="h-full w-full">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="text-center">
            <div className="mb-2 h-6 w-6 animate-spin rounded-full border-2 border-purple-300 border-t-purple-600"></div>
            <p className="text-sm text-purple-200">Loading model...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="max-w-xs text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto mb-2 h-8 w-8 text-red-500"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
            <p className="text-red-400">{error}</p>
          </div>
        </div>
      )}
    </div>
  )
}
