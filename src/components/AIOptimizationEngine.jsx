import React, { useState, useEffect } from 'react'
import { Brain, Zap, Target, AlertTriangle, CheckCircle } from 'lucide-react'

const AIOptimizationEngine = ({ project }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const optimizationSteps = [
    {
      name: 'Analyzing Input Data',
      description: 'Processing architectural plans and material specifications',
      icon: Brain,
      color: 'text-blue-400',
      duration: 20
    },
    {
      name: 'Calculating Layouts',
      description: 'Generating multiple layout configurations using AI algorithms',
      icon: Target,
      color: 'text-green-400',
      duration: 40
    },
    {
      name: 'Optimizing Waste Reduction',
      description: 'Minimizing material waste through intelligent cutting patterns',
      icon: Zap,
      color: 'text-yellow-400',
      duration: 25
    },
    {
      name: 'Validating Compliance',
      description: 'Checking building codes and safety requirements',
      icon: AlertTriangle,
      color: 'text-purple-400',
      duration: 10
    },
    {
      name: 'Finalizing Results',
      description: 'Compiling optimization report and recommendations',
      icon: CheckCircle,
      color: 'text-emerald-400',
      duration: 5
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + 1
        
        // Calculate current step based on progress
        let totalDuration = 0
        let stepIndex = 0
        
        for (let i = 0; i < optimizationSteps.length; i++) {
          totalDuration += optimizationSteps[i].duration
          if (newProgress <= totalDuration) {
            stepIndex = i
            break
          }
        }
        
        setCurrentStep(stepIndex)
        
        if (newProgress >= 100) {
          clearInterval(timer)
          return 100
        }
        
        return newProgress
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="card bg-slate-800 border-slate-700 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">AI Optimization Engine</h3>
          <p className="text-slate-400">Processing your project with advanced algorithms</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-slate-400 mb-2">
          <span>Overall Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div 
            className="ai-processing h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Optimization Steps */}
      <div className="space-y-4">
        {optimizationSteps.map((step, index) => {
          const isActive = index === currentStep
          const isCompleted = index < currentStep
          const StepIcon = step.icon

          return (
            <div
              key={index}
              className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-slate-700/80 border border-primary-500/30' 
                  : isCompleted
                  ? 'bg-slate-700/40'
                  : 'bg-slate-700/20'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isActive 
                  ? 'bg-primary-600 text-white' 
                  : isCompleted
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-600 text-slate-400'
              }`}>
                {isCompleted ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <StepIcon className={`w-5 h-5 ${isActive ? 'optimization-pulse' : ''}`} />
                )}
              </div>
              
              <div className="flex-1">
                <h4 className={`font-medium transition-colors duration-300 ${
                  isActive || isCompleted ? 'text-white' : 'text-slate-400'
                }`}>
                  {step.name}
                </h4>
                <p className={`text-sm transition-colors duration-300 ${
                  isActive ? 'text-slate-300' : 'text-slate-500'
                }`}>
                  {step.description}
                </p>
              </div>

              {isActive && (
                <div className="w-6 h-6">
                  <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* AI Insights */}
      <div className="mt-6 p-4 bg-slate-700/30 rounded-lg border border-slate-600">
        <h4 className="text-white font-medium mb-2">AI Insights</h4>
        <div className="space-y-2 text-sm">
          <p className="text-slate-300">• Analyzing {project.materials.length} material types for optimal placement</p>
          <p className="text-slate-300">• Considering {project.optimizationSettings.priority.replace('_', ' ')} as primary objective</p>
          <p className="text-slate-300">• Processing cutting patterns to minimize waste generation</p>
          <p className="text-slate-300">• Validating against building codes and safety standards</p>
        </div>
      </div>
    </div>
  )
}

export default AIOptimizationEngine