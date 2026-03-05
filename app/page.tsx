import { FileConverter } from "@/components/file-converter"
import { ThreeDIllustration } from "@/components/3d-illustration"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-purple-600 opacity-20 blur-3xl"></div>
        <div className="absolute top-1/3 -left-24 h-96 w-96 rounded-full bg-blue-600 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 h-96 w-96 rounded-full bg-indigo-600 opacity-20 blur-3xl"></div>
      </div>

      <main className="container relative mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 flex flex-col items-center md:flex-row md:items-start md:justify-between">
            <div className="mb-8 text-center md:mb-0 md:max-w-xl md:text-left">
              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">3D Model Converter</h1>
              <p className="mb-6 text-lg text-purple-200">
                Convert your 3D models between different file formats with ease. Fast, secure, and high-quality
                conversions.
              </p>
              <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-400"></span>
                <span className="text-sm text-purple-100">No signup required</span>
              </div>
            </div>

            <div className="h-64 w-64">
              <ThreeDIllustration />
            </div>
          </div>

          <FileConverter />

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-purple-800/50 to-indigo-900/50 p-6 backdrop-blur-sm">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-purple-500/20 blur-xl"></div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/30 text-purple-200 backdrop-blur-sm">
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
                  className="h-6 w-6"
                >
                  <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                  <path d="M3 15v4h16a2 2 0 0 0 0-4H3z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-medium text-white">Multiple Formats</h3>
              <p className="text-purple-200">Support for OBJ, FBX, GLTF, STL, and more popular 3D file formats.</p>
            </div>
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-indigo-800/50 to-blue-900/50 p-6 backdrop-blur-sm">
              <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-indigo-500/20 blur-xl"></div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/30 text-indigo-200 backdrop-blur-sm">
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
                  className="h-6 w-6"
                >
                  <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1" />
                  <path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1" />
                  <path d="M12 12v9" />
                  <path d="M8 17h8" />
                  <path d="M12 3v9" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-medium text-white">Secure Processing</h3>
              <p className="text-indigo-200">Your files are processed securely and never stored permanently.</p>
            </div>
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-800/50 to-purple-900/50 p-6 backdrop-blur-sm">
              <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-blue-500/20 blur-xl"></div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/30 text-blue-200 backdrop-blur-sm">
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
                  className="h-6 w-6"
                >
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-medium text-white">High Quality</h3>
              <p className="text-blue-200">Preserve model quality with our advanced conversion algorithms.</p>
            </div>
          </div>
        </div>
      </main>
      <footer className="relative border-t border-white/10 py-8 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center text-purple-200">
          <p>© {new Date().getFullYear()} 3D Model Converter. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
