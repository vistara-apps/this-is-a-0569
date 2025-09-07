import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database schema helper functions
export const createUser = async (userData) => {
  const { data, error } = await supabase
    .from('users')
    .insert([userData])
    .select()
  
  if (error) throw error
  return data[0]
}

export const getUser = async (userId) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('userId', userId)
    .single()
  
  if (error) throw error
  return data
}

export const createProject = async (projectData) => {
  const { data, error } = await supabase
    .from('projects')
    .insert([projectData])
    .select()
  
  if (error) throw error
  return data[0]
}

export const getProjects = async (userId) => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('userId', userId)
    .order('createdAt', { ascending: false })
  
  if (error) throw error
  return data
}

export const updateProject = async (projectId, updates) => {
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('projectId', projectId)
    .select()
  
  if (error) throw error
  return data[0]
}

export const deleteProject = async (projectId) => {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('projectId', projectId)
  
  if (error) throw error
}

export const createLayout = async (layoutData) => {
  const { data, error } = await supabase
    .from('layouts')
    .insert([layoutData])
    .select()
  
  if (error) throw error
  return data[0]
}

export const getLayouts = async (projectId) => {
  const { data, error } = await supabase
    .from('layouts')
    .select('*')
    .eq('projectId', projectId)
  
  if (error) throw error
  return data
}

// File upload helper
export const uploadFile = async (file, bucket = 'project-files') => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Math.random()}.${fileExt}`
  const filePath = `${fileName}`

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file)

  if (error) throw error
  
  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath)

  return { path: filePath, url: publicUrl }
}
