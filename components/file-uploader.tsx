"use client"

import type React from "react"

import { useState, useRef } from "react"

interface FileUploaderProps {
  onFileSelected: (file: File) => void
}

export function FileUploader({ onFileSelected }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0]
      handleFile(file)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      handleFile(file)
    }
  }

  const handleFile = (file: File) => {
    // Check if file is a 3D model format
    const validExtensions = ["obj", "fbx", "gltf", "glb", "stl", "dae", "3ds", "ply"]
    const fileExtension = file.name.split(".").pop()?.toLowerCase() || ""

    if (validExtensions.includes(fileExtension)) {
      onFileSelected(file)
    } else {
      alert("Please upload a valid 3D model file. Supported formats: OBJ, FBX, GLTF, GLB, STL, DAE, 3DS, PLY")
    }
  }

  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  return (
    <div
      className={`group relative flex min-h-[300px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed p-6 transition-colors ${
        isDragging ? "border-purple-400 bg-purple-500/20" : "border-white/20 bg-white/5 hover:bg-white/10"
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={openFileDialog}
    >
      <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-purple-500/20 blur-xl transition-all duration-700 group-hover:bg-purple-500/30"></div>
      <div className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-blue-500/20 blur-xl transition-all duration-700 group-hover:bg-blue-500/30"></div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInput}
        className="hidden"
        accept=".obj,.fbx,.gltf,.glb,.stl,.dae,.3ds,.ply"
      />

      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 backdrop-blur-sm">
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
          className="h-8 w-8 text-purple-200"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" x2="12" y1="3" y2="15" />
        </svg>
      </div>

      <p className="mb-2 text-lg font-semibold text-white">Drag & Drop your 3D model here</p>
      <p className="mb-4 text-sm text-purple-200">or click to browse files</p>

      <p className="text-xs text-purple-200">Supported formats: OBJ, FBX, GLTF, GLB, STL, DAE, 3DS, PLY</p>
      <p className="mt-1 text-xs text-purple-200">Maximum file size: 100MB</p>
    </div>
  )
}
