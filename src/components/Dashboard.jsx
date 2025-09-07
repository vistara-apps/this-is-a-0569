import React, { useState } from 'react'
import { Plus, Upload, Target, Clock, TrendingDown, Building2, FileText, Zap } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import ProjectCard from './ProjectCard'
import NewProjectModal from './NewProjectModal'

const Dashboard = ({ onProjectSelect }) => {
  const { projects } = useUser()
  const [showNewProject, setShowNewProject] = useState(false)

  const completedProjects = projects.filter(p => p.status === 'completed')
  const avgWasteReduction = completedProjects.length > 0 
    ? completedProjects.reduce((sum, p) => sum + (p.wasteReduction || 0), 0) / completedProjects.length
    : 0
  const avgTimeSavings = completedProjects.length > 0
    ? completedProjects.reduce((sum, p) => sum + (p.timeSavings || 0), 0) / completedProjects.length
    : 0

  const stats = [
    {
      name: 'Total Projects',
      value: projects.length,
      icon: Building2,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10'
    },
    {
      name: 'Avg. Waste Reduction',
      value: `${avgWasteReduction.toFixed(1)}%`,
      icon: TrendingDown,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10'
    },
    {
      name: 'Avg. Time Savings',
      value: `${avgTimeSavings.toFixed(1)}%`,
      icon: Clock,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10'
    },
    {
      name: 'Optimizations',
      value: completedProjects.length,
      icon: Zap,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10'
    }
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Optimize your builds, slash waste, and accelerate construction</p>
        </div>
        <button
          onClick={() => setShowNewProject(true)}
          className="btn-primary flex items-center space-x-2 bg-primary-600 hover:bg-primary-700"
        >
          <Plus className="w-5 h-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.name}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card bg-slate-800 border-slate-700 p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            onClick={() => setShowNewProject(true)}
            className="flex items-center p-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            <Upload className="w-8 h-8 text-primary-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-white">Upload Plans</div>
              <div className="text-sm text-slate-400">Start a new optimization</div>
            </div>
          </button>
          
          <button className="flex items-center p-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
            <Target className="w-8 h-8 text-green-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-white">View Templates</div>
              <div className="text-sm text-slate-400">Use pre-built layouts</div>
            </div>
          </button>
          
          <button className="flex items-center p-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
            <FileText className="w-8 h-8 text-yellow-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-white">Documentation</div>
              <div className="text-sm text-slate-400">Learn optimization tips</div>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recent Projects</h2>
          <button className="text-primary-400 hover:text-primary-300 text-sm font-medium">
            View All
          </button>
        </div>
        
        {projects.length === 0 ? (
          <div className="card bg-slate-800 border-slate-700 p-12 text-center">
            <Building2 className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No projects yet</h3>
            <p className="text-slate-400 mb-6">Get started by creating your first optimization project</p>
            <button
              onClick={() => setShowNewProject(true)}
              className="btn-primary bg-primary-600 hover:bg-primary-700"
            >
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.projectId}
                project={project}
                onClick={() => onProjectSelect(project)}
              />
            ))}
          </div>
        )}
      </div>

      {/* New Project Modal */}
      {showNewProject && (
        <NewProjectModal onClose={() => setShowNewProject(false)} />
      )}
    </div>
  )
}

export default Dashboard