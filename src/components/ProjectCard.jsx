import React from 'react'
import { Calendar, TrendingDown, Clock, MoreVertical, Play, CheckCircle, AlertCircle } from 'lucide-react'

const ProjectCard = ({ project, onClick }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'completed':
        return {
          icon: CheckCircle,
          color: 'text-green-400',
          bgColor: 'bg-green-500/10',
          text: 'Completed'
        }
      case 'processing':
        return {
          icon: Play,
          color: 'text-blue-400',
          bgColor: 'bg-blue-500/10',
          text: 'Processing'
        }
      case 'draft':
        return {
          icon: AlertCircle,
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-500/10',
          text: 'Draft'
        }
      default:
        return {
          icon: AlertCircle,
          color: 'text-gray-400',
          bgColor: 'bg-gray-500/10',
          text: 'Unknown'
        }
    }
  }

  const statusConfig = getStatusConfig(project.status)
  const StatusIcon = statusConfig.icon

  return (
    <div
      onClick={onClick}
      className="project-card-3d card bg-slate-800 border-slate-700 p-6 cursor-pointer hover:shadow-xl transition-all duration-300 hover:border-primary-500/50"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-white text-lg mb-2 line-clamp-2">
            {project.projectName}
          </h3>
          <div className="flex items-center space-x-2">
            <div className={`flex items-center px-2 py-1 rounded-full ${statusConfig.bgColor}`}>
              <StatusIcon className={`w-3 h-3 mr-1 ${statusConfig.color}`} />
              <span className={`text-xs font-medium ${statusConfig.color}`}>
                {statusConfig.text}
              </span>
            </div>
          </div>
        </div>
        <button className="text-slate-400 hover:text-white p-1">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* Metrics */}
      {project.status === 'completed' && (
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center p-3 bg-slate-700/50 rounded-lg">
            <TrendingDown className="w-5 h-5 text-green-400 mx-auto mb-1" />
            <div className="text-lg font-bold text-white">{project.wasteReduction}%</div>
            <div className="text-xs text-slate-400">Waste Reduced</div>
          </div>
          <div className="text-center p-3 bg-slate-700/50 rounded-lg">
            <Clock className="w-5 h-5 text-purple-400 mx-auto mb-1" />
            <div className="text-lg font-bold text-white">{project.timeSavings}%</div>
            <div className="text-xs text-slate-400">Time Saved</div>
          </div>
        </div>
      )}

      {project.status === 'processing' && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
            <span>AI Optimization</span>
            <span>Processing...</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div className="ai-processing h-2 rounded-full w-3/4"></div>
          </div>
        </div>
      )}

      {/* Materials */}
      <div className="mb-4">
        <div className="text-sm text-slate-400 mb-2">Materials</div>
        <div className="flex flex-wrap gap-1">
          {project.materials.slice(0, 3).map((material, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded"
            >
              {material}
            </span>
          ))}
          {project.materials.length > 3 && (
            <span className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
              +{project.materials.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-slate-400 pt-4 border-t border-slate-700">
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-1" />
          {new Date(project.createdAt).toLocaleDateString()}
        </div>
        <div className="font-medium text-primary-400">
          View Details →
        </div>
      </div>
    </div>
  )
}

export default ProjectCard