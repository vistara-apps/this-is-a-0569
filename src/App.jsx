import React, { useState, useEffect } from 'react'
import { Building2, Home, Settings as SettingsIcon, CreditCard, LogOut, Menu, X } from 'lucide-react'
import { Toaster } from 'react-hot-toast'
import Dashboard from './components/Dashboard'
import ProjectDetail from './components/ProjectDetail'
import Settings from './components/Settings'
import Billing from './components/Billing'
import UserProvider from './contexts/UserContext'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', icon: Home, key: 'dashboard' },
    { name: 'Projects', icon: Building2, key: 'projects' },
    { name: 'Settings', icon: SettingsIcon, key: 'settings' },
    { name: 'Billing', icon: CreditCard, key: 'billing' },
  ]

  const handleProjectSelect = (project) => {
    setSelectedProject(project)
    setCurrentView('project-detail')
  }

  const handleBackToDashboard = () => {
    setSelectedProject(null)
    setCurrentView('dashboard')
  }

  const renderContent = () => {
    switch (currentView) {
      case 'project-detail':
        return (
          <ProjectDetail 
            project={selectedProject} 
            onBack={handleBackToDashboard}
          />
        )
      case 'settings':
        return <Settings />
      case 'billing':
        return <Billing />
      default:
        return <Dashboard onProjectSelect={handleProjectSelect} />
    }
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-slate-900">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-50 lg:hidden bg-black bg-opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="flex items-center justify-between h-16 px-6 border-b border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold text-lg">LayoutMaster AI</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="mt-6 px-3">
            {navigation.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setCurrentView(item.key)
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md mb-1 transition-colors ${
                  currentView === item.key
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </button>
            ))}
          </nav>

          <div className="absolute bottom-4 left-3 right-3">
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white rounded-md transition-colors">
              <LogOut className="w-5 h-5 mr-3" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:ml-64 flex flex-col min-h-screen">
          {/* Top bar */}
          <div className="h-16 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center space-x-4 ml-auto">
              <div className="text-right">
                <div className="text-sm font-medium text-white">John Doe</div>
                <div className="text-xs text-slate-400">Pro Plan</div>
              </div>
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">JD</span>
              </div>
            </div>
          </div>

          {/* Page content */}
          <main className="flex-1 bg-slate-900">
            {renderContent()}
          </main>
        </div>
      </div>
      
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            border: '1px solid #334155',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#f1f5f9',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#f1f5f9',
            },
          },
        }}
      />
    </UserProvider>
  )
}

export default App
