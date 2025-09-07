import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { 
  Upload, 
  File, 
  FileText, 
  Image, 
  X, 
  AlertCircle, 
  CheckCircle,
  Loader2
} from 'lucide-react'
import { uploadFile } from '../lib/supabase'
import { useUser } from '../contexts/UserContext'
import { canUserPerformAction } from '../lib/stripe'
import toast from 'react-hot-toast'

const FileDropzone = ({ onFilesUploaded, acceptedFileTypes = {}, maxFiles = 10 }) => {
  const { user } = useUser()
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [uploading, setUploading] = useState(false)

  const defaultAcceptedTypes = {
    'application/pdf': ['.pdf'],
    'application/vnd.ms-excel': ['.xls'],
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    'text/csv': ['.csv'],
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/svg+xml': ['.svg'],
    'application/dxf': ['.dxf'],
    'application/dwg': ['.dwg'],
    'text/plain': ['.txt'],
    'application/json': ['.json']
  }

  const acceptTypes = Object.keys(acceptedFileTypes).length > 0 ? acceptedFileTypes : defaultAcceptedTypes

  const onDrop = useCallback(async (acceptedFiles, rejectedFiles) => {
    // Handle rejected files
    if (rejectedFiles.length > 0) {
      rejectedFiles.forEach(({ file, errors }) => {
        errors.forEach(error => {
          if (error.code === 'file-too-large') {
            toast.error(`File ${file.name} is too large. Maximum size allowed.`)
          } else if (error.code === 'file-invalid-type') {
            toast.error(`File ${file.name} has an invalid type.`)
          } else {
            toast.error(`Error with file ${file.name}: ${error.message}`)
          }
        })
      })
    }

    if (acceptedFiles.length === 0) return

    // Check user permissions
    const canUpload = canUserPerformAction(user, 'upload_file')
    for (const file of acceptedFiles) {
      if (!canUpload(file.size)) {
        toast.error(`File ${file.name} exceeds your plan's upload limit`)
        return
      }
    }

    setUploading(true)
    const newFiles = []

    try {
      for (const file of acceptedFiles) {
        const fileData = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          status: 'uploading',
          progress: 0,
          file: file
        }
        
        setUploadedFiles(prev => [...prev, fileData])
        newFiles.push(fileData)

        try {
          // Simulate upload progress
          for (let progress = 0; progress <= 100; progress += 20) {
            await new Promise(resolve => setTimeout(resolve, 200))
            setUploadedFiles(prev => 
              prev.map(f => 
                f.id === fileData.id 
                  ? { ...f, progress }
                  : f
              )
            )
          }

          // In a real app, upload to Supabase
          // const uploadResult = await uploadFile(file)
          
          // For demo, simulate successful upload
          const uploadResult = {
            path: `uploads/${file.name}`,
            url: URL.createObjectURL(file)
          }

          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === fileData.id 
                ? { 
                    ...f, 
                    status: 'completed', 
                    progress: 100,
                    url: uploadResult.url,
                    path: uploadResult.path
                  }
                : f
            )
          )

        } catch (error) {
          console.error('Upload error:', error)
          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === fileData.id 
                ? { ...f, status: 'error', error: error.message }
                : f
            )
          )
          toast.error(`Failed to upload ${file.name}`)
        }
      }

      // Notify parent component
      if (onFilesUploaded) {
        onFilesUploaded(newFiles)
      }

    } catch (error) {
      console.error('Upload process error:', error)
      toast.error('Failed to process files')
    } finally {
      setUploading(false)
    }
  }, [user, onFilesUploaded])

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: acceptTypes,
    maxFiles,
    maxSize: 100 * 1024 * 1024, // 100MB default
    multiple: true
  })

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId))
  }

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) return Image
    if (fileType.includes('pdf')) return FileText
    return File
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'uploading': return <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />
      default: return null
    }
  }

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragActive && !isDragReject
            ? 'border-primary-400 bg-primary-400/10'
            : isDragReject
            ? 'border-red-400 bg-red-400/10'
            : 'border-slate-600 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800/70'
        }`}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center space-y-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
            isDragActive && !isDragReject
              ? 'bg-primary-500'
              : isDragReject
              ? 'bg-red-500'
              : 'bg-slate-700'
          }`}>
            <Upload className={`w-8 h-8 ${
              isDragActive && !isDragReject
                ? 'text-white'
                : isDragReject
                ? 'text-white'
                : 'text-slate-400'
            }`} />
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-white mb-2">
              {isDragActive && !isDragReject
                ? 'Drop files here'
                : isDragReject
                ? 'Some files are not supported'
                : 'Upload your project files'
              }
            </h3>
            <p className="text-slate-400 text-sm">
              {isDragActive && !isDragReject
                ? 'Release to upload'
                : isDragReject
                ? 'Please check file types and sizes'
                : 'Drag & drop files here, or click to browse'
              }
            </p>
          </div>
          
          <div className="text-xs text-slate-500">
            <p>Supported formats: PDF, Excel, CSV, Images, DXF, DWG, JSON</p>
            <p>Maximum file size: 100MB per file</p>
          </div>
        </div>
      </div>

      {/* File List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-white">Uploaded Files</h4>
          <div className="space-y-2">
            {uploadedFiles.map((file) => {
              const FileIcon = getFileIcon(file.type)
              return (
                <div
                  key={file.id}
                  className="flex items-center space-x-3 p-3 bg-slate-800 rounded-lg border border-slate-700"
                >
                  <FileIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-white truncate">
                        {file.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(file.status)}
                        <button
                          onClick={() => removeFile(file.id)}
                          className="text-slate-400 hover:text-red-400 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-slate-500">
                        {formatFileSize(file.size)}
                      </p>
                      {file.status === 'error' && (
                        <p className="text-xs text-red-400">
                          {file.error || 'Upload failed'}
                        </p>
                      )}
                    </div>
                    
                    {file.status === 'uploading' && (
                      <div className="mt-2">
                        <div className="w-full bg-slate-700 rounded-full h-1">
                          <div
                            className="bg-primary-600 h-1 rounded-full transition-all duration-300"
                            style={{ width: `${file.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default FileDropzone
