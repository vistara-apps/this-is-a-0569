import React, { useState, useEffect } from 'react'
import { ArrowLeft, Download, Share2, Settings, Eye, Grid3X3, List, Zap, TrendingDown, Clock, AlertTriangle, CheckCircle } from 'lucide-react'
import LayoutViewer from './LayoutViewer'
import AIOptimizationEngine from './AIOptimizationEngine'

const ProjectDetail = ({ project, onBack }) => {
  const [viewMode, setViewMode] = useState('2d')
  const [activeTab, setActiveTab] = useState('overview')
  const [optimizationResults, setOptimizationResults] = useState(null)
  const [isOptimizing, setIsOptimizing] = useState(project.status === 'processing')

  useEffect(() => {
    if (project.status === 'processing') {
      // Simulate AI optimization process
      const timer = setTimeout(() => {
        setIsOptimizing(false)
        const results = {
          originalLayout: {
            wastePercentage: 28.5,
            constructionTime: 45,
            materialCost: 125000
          },
          optimizedLayout: {
            wastePercentage: 4.8,
            constructionTime: 37,
            materialCost: 98500
          },
          improvements: {
            wasteReduction: 23.7,
            timeReduction: 17.8,
            costSavings: 26500
          },
          sequence: [
            'Foundation preparation and concrete pouring',
            'Steel frame assembly (optimized order)',
            'Panel installation with minimal cuts',
            'Window and door installation',
            'Interior finishing'
          ],
          complianceChecks: [
            { item: 'Building Height Clearance', status: 'passed', details: 'Within 40ft limit' },
            { item: 'Fire Safety Access', status: 'passed', details: 'Adequate egress routes' },
            { item: 'ADA Compliance', status: 'warning', details: 'Ramp gradient at 8.2% (max 8.33%)' },
            { item: 'Structural Load Distribution', status: 'passed', details: 'Within safety margins' }
          ]
        }
        setOptimizationResults(results)
      }, 3000)

      return () => clearTimeout(timer)
    } else if (project.status === 'completed') {
      // Load existing results for completed projects
      setOptimizationResults({
        originalLayout: {
          wastePercentage: 32.1,
          constructionTime: 42,
          materialCost: 135000
        },
        optimizedLayout: {
          wastePercentage: 8.6,
          constructionTime: 34.5,
          materialCost: 108000
        },
        improvements: {
          wasteReduction: project.wasteReduction || 23.5,
          timeReduction: project.timeSavings || 18.2,
          costSavings: 27000
        },
        sequence: [
          'Foundation preparation with optimized concrete usage',
          'Steel beam installation in calculated sequence',
          'Wall panel placement minimizing cuts',
          'Roofing with optimized material layout',
          'Final assembly and finishing'
        ],
        complianceChecks: [
          { item: 'Building Height Clearance', status: 'passed', details: 'Within 40ft limit' },
          { item: 'Fire Safety Access', status: 'passed', details: 'Adequate egress routes' },
          { item: 'ADA Compliance', status: 'passed', details: 'All requirements met' },
          { item: 'Structural Load Distribution', status: 'passed', details: 'Within safety margins' }
        ]
      })
    }
  }, [project])

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Eye },
    { id: 'layout', name: 'Layout Viewer', icon: Grid3X3 },
    { id: 'sequence', name: 'Construction Sequence', icon: List },
    { id: 'compliance', name: 'Code Compliance', icon: CheckCircle }
  ]

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Project Info */}
      <div className="card bg-slate-800 border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Project Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-slate-400">Project Name</label>
            <p className="text-white font-medium">{project.projectName}</p>
          </div>
          <div>
            <label className="text-sm text-slate-400">Created</label>
            <p className="text-white font-medium">{new Date(project.createdAt).toLocaleDateString()}</p>
          </div>
          <div>
            <label className="text-sm text-slate-400">Status</label>
            <p className="text-white font-medium capitalize">{project.status}</p>
          </div>
          <div>
            <label className="text-sm text-slate-400">Optimization Priority</label>
            <p className="text-white font-medium capitalize">{project.optimizationSettings.priority.replace('_', ' ')}</p>
          </div>
        </div>
      </div>

      {/* Materials */}
      <div className="card bg-slate-800 border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Materials</h3>
        <div className="flex flex-wrap gap-2">
          {project.materials.map((material, index) => (
            <span key={index} className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-full">
              {material}
            </span>
          ))}
        </div>
      </div>

      {/* Optimization Results */}
      {optimizationResults && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="metric-card p-6 rounded-lg">
            <div className="flex items-center mb-2">
              <TrendingDown className="w-6 h-6 text-green-400 mr-2" />
              <h4 className="text-white font-medium">Waste Reduction</h4>
            </div>
            <div className="text-3xl font-bold text-green-400 mb-1">
              {optimizationResults.improvements.wasteReduction.toFixed(1)}%
            </div>
            <p className="text-slate-400 text-sm">
              From {optimizationResults.originalLayout.wastePercentage}% to {optimizationResults.optimizedLayout.wastePercentage}%
            </p>
          </div>

          <div className="metric-card p-6 rounded-lg">
            <div className="flex items-center mb-2">
              <Clock className="w-6 h-6 text-purple-400 mr-2" />
              <h4 className="text-white font-medium">Time Savings</h4>
            </div>
            <div className="text-3xl font-bold text-purple-400 mb-1">
              {optimizationResults.improvements.timeReduction.toFixed(1)}%
            </div>
            <p className="text-slate-400 text-sm">
              From {optimizationResults.originalLayout.constructionTime} to {optimizationResults.optimizedLayout.constructionTime} days
            </p>
          </div>

          <div className="metric-card p-6 rounded-lg">
            <div className="flex items-center mb-2">
              <Zap className="w-6 h-6 text-yellow-400 mr-2" />
              <h4 className="text-white font-medium">Cost Savings</h4>
            </div>
            <div className="text-3xl font-bold text-yellow-400 mb-1">
              ${optimizationResults.improvements.costSavings.toLocaleString()}
            </div>
            <p className="text-slate-400 text-sm">
              From ${optimizationResults.originalLayout.materialCost.toLocaleString()} to ${optimizationResults.optimizedLayout.materialCost.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* AI Optimization Engine */}
      {isOptimizing && (
        <AIOptimizationEngine project={project} />
      )}
    </div>
  )

  const renderSequence = () => (
    <div className="space-y-6">
      <div className="card bg-slate-800 border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recommended Construction Sequence</h3>
        {optimizationResults ? (
          <div className="space-y-4">
            {optimizationResults.sequence.map((step, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-slate-700/50 rounded-lg">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-medium text-sm">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{step}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400">Complete optimization to view construction sequence.</p>
        )}
      </div>
    </div>
  )

  const renderCompliance = () => (
    <div className="space-y-6">
      <div className="card bg-slate-800 border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Code Compliance Check</h3>
        {optimizationResults ? (
          <div className="space-y-4">
            {optimizationResults.complianceChecks.map((check, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {check.status === 'passed' ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  )}
                  <div>
                    <p className="text-white font-medium">{check.item}</p>
                    <p className="text-slate-400 text-sm">{check.details}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  check.status === 'passed' 
                    ? 'bg-green-500/10 text-green-400' 
                    : 'bg-yellow-500/10 text-yellow-400'
                }`}>
                  {check.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400">Complete optimization to view compliance results.</p>
        )}
      </div>
    </div>
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">{project.projectName}</h1>
            <p className="text-slate-400">Project optimization and analysis</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="btn-secondary bg-slate-700 border-slate-600 text-white hover:bg-slate-600 flex items-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button className="btn-secondary bg-slate-700 border-slate-600 text-white hover:bg-slate-600 flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="btn-secondary bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-700">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-400'
                  : 'border-transparent text-slate-400 hover:text-white hover:border-slate-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="min-h-96">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'layout' && (
          <LayoutViewer 
            project={project} 
            viewMode={viewMode} 
            setViewMode={setViewMode}
            optimizationResults={optimizationResults}
          />
        )}
        {activeTab === 'sequence' && renderSequence()}
        {activeTab === 'compliance' && renderCompliance()}
      </div>
    </div>
  )
}

export default ProjectDetail