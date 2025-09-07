import React, { useState } from 'react'
import { X, Upload, Target, Settings, Loader2 } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const NewProjectModal = ({ onClose }) => {
  const { addProject } = useUser()
  const [step, setStep] = useState(1)
  const [projectData, setProjectData] = useState({
    projectName: '',
    materials: [],
    optimizationSettings: {
      priority: 'waste_reduction',
      materialType: 'mixed'
    },
    files: []
  })
  const [isCreating, setIsCreating] = useState(false)

  const materialOptions = [
    'Steel Beams', 'Concrete Panels', 'Glass Windows', 'Lumber', 
    'Drywall', 'Insulation', 'Metal Sheets', 'Concrete Foundation',
    'Rebar', 'Plywood', 'Brick', 'Stone', 'Vinyl Siding'
  ]

  const priorityOptions = [
    { value: 'waste_reduction', label: 'Minimize Waste', description: 'Focus on reducing material waste' },
    { value: 'time_optimization', label: 'Optimize Time', description: 'Focus on construction speed' },
    { value: 'cost_efficiency', label: 'Cost Efficiency', description: 'Balance cost and efficiency' }
  ]

  const materialTypeOptions = [
    { value: 'mixed', label: 'Mixed Materials' },
    { value: 'wood', label: 'Wood/Lumber' },
    { value: 'steel', label: 'Steel/Metal' },
    { value: 'concrete', label: 'Concrete' }
  ]

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files)
    setProjectData(prev => ({
      ...prev,
      files: [...prev.files, ...files]
    }))
  }

  const handleMaterialToggle = (material) => {
    setProjectData(prev => ({
      ...prev,
      materials: prev.materials.includes(material)
        ? prev.materials.filter(m => m !== material)
        : [...prev.materials, material]
    }))
  }

  const handleCreateProject = async () => {
    setIsCreating(true)
    
    // Simulate project creation and AI processing
    setTimeout(() => {
      const newProject = addProject(projectData)
      setIsCreating(false)
      onClose()
      
      // Simulate AI processing completion after 5 seconds
      setTimeout(() => {
        // This would normally be handled by a real AI service
        console.log('AI processing completed for project:', newProject.projectId)
      }, 5000)
    }, 2000)
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return projectData.projectName.trim().length > 0
      case 2:
        return projectData.materials.length > 0
      case 3:
        return true
      default:
        return false
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-xl font-semibold text-white">New Project</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-slate-700">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  i <= step ? 'bg-primary-600 text-white' : 'bg-slate-700 text-slate-400'
                }`}>
                  {i}
                </div>
                {i < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    i < step ? 'bg-primary-600' : 'bg-slate-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={step >= 1 ? 'text-white' : 'text-slate-400'}>Project Details</span>
            <span className={step >= 2 ? 'text-white' : 'text-slate-400'}>Materials</span>
            <span className={step >= 3 ? 'text-white' : 'text-slate-400'}>Optimization</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={projectData.projectName}
                  onChange={(e) => setProjectData(prev => ({ ...prev, projectName: e.target.value }))}
                  className="input-field bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  placeholder="Enter project name..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Upload Files (Optional)
                </label>
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-slate-500 transition-colors">
                  <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-white font-medium mb-2">Drop files here or click to upload</p>
                  <p className="text-slate-400 text-sm mb-4">DWG, DXF, PDF files supported</p>
                  <input
                    type="file"
                    multiple
                    accept=".dwg,.dxf,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="btn-secondary cursor-pointer inline-block bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                  >
                    Choose Files
                  </label>
                </div>
                {projectData.files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {projectData.files.map((file, index) => (
                      <div key={index} className="flex items-center p-2 bg-slate-700 rounded">
                        <span className="text-white text-sm">{file.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Select Materials</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {materialOptions.map((material) => (
                    <button
                      key={material}
                      onClick={() => handleMaterialToggle(material)}
                      className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                        projectData.materials.includes(material)
                          ? 'bg-primary-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      {material}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Optimization Settings</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-3">
                      Optimization Priority
                    </label>
                    <div className="space-y-3">
                      {priorityOptions.map((option) => (
                        <label
                          key={option.value}
                          className="flex items-start p-4 bg-slate-700 rounded-lg cursor-pointer hover:bg-slate-600 transition-colors"
                        >
                          <input
                            type="radio"
                            name="priority"
                            value={option.value}
                            checked={projectData.optimizationSettings.priority === option.value}
                            onChange={(e) => setProjectData(prev => ({
                              ...prev,
                              optimizationSettings: {
                                ...prev.optimizationSettings,
                                priority: e.target.value
                              }
                            }))}
                            className="mt-1 mr-3 text-primary-600"
                          />
                          <div>
                            <div className="text-white font-medium">{option.label}</div>
                            <div className="text-slate-400 text-sm">{option.description}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Primary Material Type
                    </label>
                    <select
                      value={projectData.optimizationSettings.materialType}
                      onChange={(e) => setProjectData(prev => ({
                        ...prev,
                        optimizationSettings: {
                          ...prev.optimizationSettings,
                          materialType: e.target.value
                        }
                      }))}
                      className="input-field bg-slate-700 border-slate-600 text-white"
                    >
                      {materialTypeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-slate-700">
          <button
            onClick={step > 1 ? () => setStep(step - 1) : onClose}
            className="btn-secondary bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
          >
            {step > 1 ? 'Back' : 'Cancel'}
          </button>
          
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className="btn-primary bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleCreateProject}
              disabled={isCreating || !canProceed()}
              className="btn-primary bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isCreating && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isCreating ? 'Creating...' : 'Create Project'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default NewProjectModal