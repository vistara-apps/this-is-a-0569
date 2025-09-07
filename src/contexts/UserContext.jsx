import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

const UserProvider = ({ children }) => {
  const [user] = useState({
    userId: 'user_123',
    email: 'john.doe@example.com',
    subscriptionTier: 'pro',
    projects: []
  })

  const [projects, setProjects] = useState([
    {
      projectId: 'proj_1',
      projectName: 'Office Complex Layout',
      status: 'completed',
      createdAt: '2024-01-15',
      wasteReduction: 23.5,
      timeSavings: 18.2,
      materials: ['Steel Beams', 'Concrete Panels', 'Glass Windows'],
      optimizationSettings: {
        priority: 'waste_reduction',
        materialType: 'mixed'
      }
    },
    {
      projectId: 'proj_2',
      projectName: 'Residential Building',
      status: 'processing',
      createdAt: '2024-01-20',
      wasteReduction: null,
      timeSavings: null,
      materials: ['Lumber', 'Drywall', 'Insulation'],
      optimizationSettings: {
        priority: 'time_optimization',
        materialType: 'wood'
      }
    },
    {
      projectId: 'proj_3',
      projectName: 'Warehouse Layout',
      status: 'draft',
      createdAt: '2024-01-22',
      wasteReduction: null,
      timeSavings: null,
      materials: ['Steel Frame', 'Metal Sheets', 'Concrete Foundation'],
      optimizationSettings: {
        priority: 'cost_efficiency',
        materialType: 'steel'
      }
    }
  ])

  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: `proj_${Date.now()}`,
      status: 'processing',
      createdAt: new Date().toISOString().split('T')[0],
      wasteReduction: null,
      timeSavings: null
    }
    setProjects(prev => [newProject, ...prev])
    return newProject
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId ? { ...p, ...updates } : p
    ))
  }

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(p => p.projectId !== projectId))
  }

  const value = {
    user,
    projects,
    addProject,
    updateProject,
    deleteProject
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

export default UserProvider