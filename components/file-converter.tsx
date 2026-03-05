"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileUploader } from "./file-uploader"
import { ModelPreview } from "./model-preview"

const INPUT_FORMATS = [
  { value: "obj", label: "OBJ" },
  { value: "fbx", label: "FBX" },
  { value: "gltf", label: "GLTF" },
  { value: "glb", label: "GLB" },
  { value: "stl", label: "STL" },
  { value: "dae", label: "DAE (Collada)" },
  { value: "3ds", label: "3DS" },
  { value: "ply", label: "PLY" },
]

const OUTPUT_FORMATS = [
  { value: "obj", label: "OBJ" },
  { value: "fbx", label: "FBX" },
  { value: "gltf", label: "GLTF" },
  { value: "glb", label: "GLB" },
  { value: "stl", label: "STL" },
  { value: "dae", label: "DAE (Collada)" },
  { value: "ply", label: "PLY" },
]

export function FileConverter() {
  const [file, setFile] = useState<File | null>(null)
  const [outputFormat, setOutputFormat] = useState<string>("")
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [convertedFileUrl, setConvertedFileUrl] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("upload")

  const handleFileSelected = (selectedFile: File) => {
    setFile(selectedFile)
    setConvertedFileUrl(null)

    // Extract file extension and set it as input format
    const fileExtension = selectedFile.name.split(".").pop()?.toLowerCase() || ""

    // Automatically switch to preview tab when file is uploaded
    setActiveTab("preview")
  }

  const handleConvert = () => {
    if (!file || !outputFormat) return

    setIsConverting(true)
    setProgress(0)

    // Simulate conversion process
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 10
        if (newProgress >= 100) {
          clearInterval(interval)
          setIsConverting(false)
          // In a real app, this would be the URL to the converted file from the server
          setConvertedFileUrl(URL.createObjectURL(new Blob([file], { type: "application/octet-stream" })))
          return 100
        }
        return newProgress
      })
    }, 300)
  }

  return (
    <Card className="overflow-hidden bg-gradient-to-br from-purple-900/40 to-indigo-900/40 p-6 shadow-xl backdrop-blur-sm">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6 grid w-full grid-cols-3 bg-white/10">
          <TabsTrigger value="upload" className="data-[state=active]:bg-white/20 data-[state=active]:text-white">
            Upload
          </TabsTrigger>
          <TabsTrigger
            value="preview"
            disabled={!file}
            className="data-[state=active]:bg-white/20 data-[state=active]:text-white"
          >
            Preview
          </TabsTrigger>
          <TabsTrigger
            value="download"
            disabled={!convertedFileUrl}
            className="data-[state=active]:bg-white/20 data-[state=active]:text-white"
          >
            Download
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-0">
          <FileUploader onFileSelected={handleFileSelected} />
        </TabsContent>

        <TabsContent value="preview" className="mt-0">
          {file && (
            <div className="space-y-6">
              <div className="aspect-square w-full overflow-hidden rounded-md border border-white/10 bg-black/20">
                <ModelPreview file={file} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-purple-200">File Information</label>
                  <div className="rounded-md bg-white/10 p-3 text-sm backdrop-blur-sm">
                    <p>
                      <span className="font-medium">Name:</span> {file.name}
                    </p>
                    <p>
                      <span className="font-medium">Size:</span> {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <p>
                      <span className="font-medium">Type:</span> {file.type || "Unknown"}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-purple-200">Output Format</label>
                  <Select value={outputFormat} onValueChange={setOutputFormat}>
                    <SelectTrigger className="border-white/20 bg-white/10 text-white backdrop-blur-sm">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent className="border-purple-800 bg-purple-900 text-white">
                      {OUTPUT_FORMATS.map((format) => (
                        <SelectItem key={format.value} value={format.value} className="focus:bg-purple-800">
                          {format.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {isConverting ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-purple-200">
                    <span>Converting...</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress
                    value={progress}
                    className="bg-white/10"
                    indicatorClassName="bg-gradient-to-r from-purple-500 to-blue-500"
                  />
                </div>
              ) : (
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  onClick={handleConvert}
                  disabled={!outputFormat || isConverting}
                >
                  Convert to {outputFormat.toUpperCase()}
                </Button>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="download" className="mt-0">
          {convertedFileUrl && (
            <div className="space-y-6 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 backdrop-blur-sm">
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
                  className="h-12 w-12 text-green-400"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">Conversion Complete!</h3>
                <p className="mt-2 text-purple-200">
                  Your file has been successfully converted and is ready for download.
                </p>
              </div>

              <Button
                asChild
                className="mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                <a href={convertedFileUrl} download={`converted.${outputFormat}`}>
                  Download Converted File
                </a>
              </Button>

              <Button
                variant="outline"
                onClick={() => setActiveTab("upload")}
                className="mt-2 w-full border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                Convert Another File
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </Card>
  )
}
