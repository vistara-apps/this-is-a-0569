import React, { useState } from 'react'
import { Eye, Grid3X3, RotateCcw, ZoomIn, ZoomOut, Maximize2, Download } from 'lucide-react'

const LayoutViewer = ({ project, viewMode, setViewMode, optimizationResults }) => {
  const [selectedLayer, setSelectedLayer] = useState('all')
  const [zoom, setZoom] = useState(100)

  const layers = [
    { id: 'all', name: 'All Layers', color: 'white' },
    { id: 'structure', name: 'Structure', color: 'blue' },
    { id: 'materials', name: 'Materials', color: 'green' },
    { id: 'cuts', name: 'Cut Patterns', color: 'red' },
    { id: 'sequence', name: 'Assembly Sequence', color: 'purple' }
  ]

  const viewModes = [
    { id: '2d', name: '2D View', icon: Grid3X3 },
    { id: '3d', name: '3D View', icon: Eye }
  ]

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          {/* View Mode Toggle */}
          <div className="flex bg-slate-700 rounded-lg p-1">
            {viewModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === mode.id
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <mode.icon className="w-4 h-4" />
                <span>{mode.name}</span>
              </button>
            ))}
          </div>

          {/* Layer Selection */}
          <select
            value={selectedLayer}
            onChange={(e) => setSelectedLayer(e.target.value)}
            className="bg-slate-700 border-slate-600 text-white rounded-md px-3 py-2 text-sm"
          >
            {layers.map((layer) => (
              <option key={layer.id} value={layer.id}>
                {layer.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          {/* Zoom Controls */}
          <button
            onClick={() => setZoom(Math.max(25, zoom - 25))}
            className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-white text-sm min-w-12 text-center">{zoom}%</span>
          <button
            onClick={() => setZoom(Math.min(400, zoom + 25))}
            className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {/* Other Controls */}
          <button className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md">
            <Maximize2 className="w-4 h-4" />
          </button>
          <button className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Viewer */}
      <div className="card bg-slate-800 border-slate-700 overflow-hidden">
        <div className="layout-viewer-3d h-96 lg:h-[600px] flex items-center justify-center relative">
          {viewMode === '2d' ? (
            <div className="w-full h-full flex items-center justify-center" style={{ transform: `scale(${zoom / 100})` }}>
              {/* 2D Layout Visualization */}
              <svg
                viewBox="0 0 400 300"
                className="w-full h-full max-w-lg max-h-96 border border-slate-600 bg-slate-900 rounded-lg"
              >
                {/* Grid */}
                <defs>
                  <pattern
                    id="grid"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="rgb(71, 85, 105)"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Building Structure */}
                <rect
                  x="50"
                  y="50"
                  width="300"
                  height="200"
                  fill="none"
                  stroke="rgb(59, 130, 246)"
                  strokeWidth="2"
                />

                {/* Material Sections */}
                <rect x="70" y="70" width="80" height="60" fill="rgba(34, 197, 94, 0.3)" stroke="rgb(34, 197, 94)" strokeWidth="1" />
                <rect x="170" y="70" width="80" height="60" fill="rgba(34, 197, 94, 0.3)" stroke="rgb(34, 197, 94)" strokeWidth="1" />
                <rect x="270" y="70" width="60" height="60" fill="rgba(34, 197, 94, 0.3)" stroke="rgb(34, 197, 94)" strokeWidth="1" />

                {/* Cut Lines */}
                {selectedLayer === 'cuts' || selectedLayer === 'all' ? (
                  <>
                    <line x1="150" y1="70" x2="150" y2="130" stroke="rgb(239, 68, 68)" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="250" y1="70" x2="250" y2="130" stroke="rgb(239, 68, 68)" strokeWidth="2" strokeDasharray="5,5" />
                  </>
                ) : null}

                {/* Assembly Sequence Numbers */}
                {selectedLayer === 'sequence' || selectedLayer === 'all' ? (
                  <>
                    <circle cx="110" cy="100" r="15" fill="rgb(147, 51, 234)" />
                    <text x="110" y="105" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">1</text>
                    <circle cx="210" cy="100" r="15" fill="rgb(147, 51, 234)" />
                    <text x="210" y="105" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">2</text>
                    <circle cx="300" cy="100" r="15" fill="rgb(147, 51, 234)" />
                    <text x="300" y="105" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">3</text>
                  </>
                ) : null}

                {/* Waste Areas (Red) */}
                <rect x="270" y="140" width="60" height="30" fill="rgba(239, 68, 68, 0.3)" stroke="rgb(239, 68, 68)" strokeWidth="1" />
                <text x="300" y="158" textAnchor="middle" fill="rgb(239, 68, 68)" fontSize="10">Waste</text>
              </svg>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ transform: `scale(${zoom / 100})` }}>
              {/* 3D Layout Visualization */}
              <div className="relative w-80 h-60">
                {/* Building Base */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-32 bg-gradient-to-br from-slate-600 to-slate-700 border border-slate-500 rounded-lg perspective-1000">
                  <div className="w-full h-full bg-gradient-to-t from-slate-700 to-slate-600 rounded-lg transform rotateX-12 rotateY-6"></div>
                </div>

                {/* Building Structure */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-48 h-24 bg-gradient-to-br from-blue-600 to-blue-700 border border-blue-500 rounded transform rotateX-12 rotateY-6">
                  {/* Windows */}
                  <div className="absolute top-2 left-4 w-8 h-6 bg-yellow-200 rounded-sm opacity-80"></div>
                  <div className="absolute top-2 left-16 w-8 h-6 bg-yellow-200 rounded-sm opacity-80"></div>
                  <div className="absolute top-2 left-28 w-8 h-6 bg-yellow-200 rounded-sm opacity-80"></div>
                </div>

                {/* Material Panels */}
                <div className="absolute bottom-12 left-1/4 w-12 h-16 bg-gradient-to-br from-green-500 to-green-600 border border-green-400 rounded transform rotateY-45 opacity-90"></div>
                <div className="absolute bottom-12 right-1/4 w-12 h-16 bg-gradient-to-br from-green-500 to-green-600 border border-green-400 rounded transform rotateY--45 opacity-90"></div>

                {/* Optimization Indicators */}
                {optimizationResults && (
                  <>
                    <div className="absolute top-4 left-4 w-16 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">-{optimizationResults.improvements.wasteReduction.toFixed(0)}%</span>
                    </div>
                    <div className="absolute top-4 right-4 w-16 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">-{optimizationResults.improvements.timeReduction.toFixed(0)}%</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Loading Overlay */}
          {!optimizationResults && project.status === 'processing' && (
            <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white font-medium">Generating optimized layout...</p>
                <p className="text-slate-400 text-sm">AI processing in progress</p>
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-slate-300">Structure</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-slate-300">Optimized Materials</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-slate-300">Waste Areas</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span className="text-slate-300">Assembly Sequence</span>
            </div>
          </div>
        </div>
      </div>

      {/* Optimization Summary */}
      {optimizationResults && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card bg-slate-800 border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Before Optimization</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Material Waste:</span>
                <span className="text-white font-medium">{optimizationResults.originalLayout.wastePercentage}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Construction Time:</span>
                <span className="text-white font-medium">{optimizationResults.originalLayout.constructionTime} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Material Cost:</span>
                <span className="text-white font-medium">${optimizationResults.originalLayout.materialCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="card bg-slate-800 border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">After Optimization</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Material Waste:</span>
                <span className="text-green-400 font-medium">{optimizationResults.optimizedLayout.wastePercentage}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Construction Time:</span>
                <span className="text-purple-400 font-medium">{optimizationResults.optimizedLayout.constructionTime} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Material Cost:</span>
                <span className="text-yellow-400 font-medium">${optimizationResults.optimizedLayout.materialCost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LayoutViewer