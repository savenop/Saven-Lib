import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Folder, Image as ImageIcon, AlertCircle, Link } from 'lucide-react'
import { Project } from '../types'
import { TECH_ITEMS } from './TechStackData'

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (projectData: {
    name: string
    description: string
    image: string
    folderPath: string
    repoUrl: string
    techStack: string[]
  }) => void
  project?: Project // If editing
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, onSave, project }) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [imagePath, setImagePath] = useState('')
  const [folderPath, setFolderPath] = useState('')
  const [repoUrl, setRepoUrl] = useState('')
  const [techStack, setTechStack] = useState<string[]>([])
  const [error, setError] = useState('')

  // Sync state if project changes (e.g., when opening in edit mode)
  useEffect(() => {
    if (project) {
      setName(project.name)
      setDescription(project.description)
      setImagePath(project.image)
      setFolderPath(project.folderPath)
      setRepoUrl(project.repoUrl || '')
      setTechStack(project.techStack || [])
    } else {
      setName('')
      setDescription('')
      setImagePath('')
      setFolderPath('')
      setRepoUrl('')
      setTechStack([])
    }
    setError('')
  }, [project, isOpen])

  if (!isOpen) return null

  const handleBrowseFolder = async () => {
    try {
      const selectedDir = await window.api.selectDirectory()
      if (selectedDir) {
        setFolderPath(selectedDir)
        // Auto-fill project name if it is empty and folder path is selected
        if (!name) {
          const pathParts = selectedDir.split(/[\\/]/)
          const lastPart = pathParts[pathParts.length - 1]
          if (lastPart) setName(lastPart)
        }
      }
    } catch (err) {
      console.error('Failed to open directory dialog:', err)
    }
  }

  const handleBrowseImage = async () => {
    try {
      const selectedImg = await window.api.selectImage()
      if (selectedImg) {
        setImagePath(selectedImg)
      }
    } catch (err) {
      console.error('Failed to open image dialog:', err)
    }
  }

  const handleToggleTech = (techId: string) => {
    if (techStack.includes(techId)) {
      setTechStack(techStack.filter((id) => id !== techId))
    } else {
      setTechStack([...techStack, techId])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Project Name is required.')
      return
    }
    if (!folderPath.trim()) {
      setError('Project Folder Path is required.')
      return
    }

    onSave({
      name: name.trim(),
      description: description.trim(),
      image: imagePath.trim(),
      folderPath: folderPath.trim(),
      repoUrl: repoUrl.trim(),
      techStack
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Glassmorphic backdrop blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
      />

      {/* Claymorphic Modal Panel */}
      <motion.div
        initial={{ scale: 0.95, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 15, opacity: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative w-full max-w-lg overflow-hidden bg-brand-nearBlack border-[0.5px] border-white/10 rounded-xl shadow-clay-lg z-10 text-left flex flex-col max-h-[95vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-[0.5px] border-white/5">
          <h2 className="text-base font-bold text-neutral-100 tracking-tight">
            {project ? 'Edit Project' : 'Add New Project'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border-[0.5px] border-white/5 text-neutral-400 hover:text-white hover:bg-neutral-900 hover:border-white/10 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="p-6 flex flex-col gap-4 overflow-y-auto max-h-[75vh]"
        >
          {error && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border-[0.5px] border-red-900/30 bg-red-950/20 text-red-400 text-xs">
              <AlertCircle size={14} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Name Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-neutral-450">Project Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Starq AI"
              className="w-full px-3 py-2 bg-brand-black border-[0.5px] border-white/5 rounded-lg text-sm text-white focus:outline-none focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500/10 transition-all placeholder-neutral-600 font-medium"
            />
          </div>

          {/* Description Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-neutral-450">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. AI review management platform."
              rows={2}
              className="w-full px-3 py-2 bg-brand-black border-[0.5px] border-white/5 rounded-lg text-sm text-white resize-none focus:outline-none focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500/10 transition-all placeholder-neutral-600 font-medium"
            />
          </div>

          {/* Folder Path Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-neutral-450">Project Folder Path</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={folderPath}
                onChange={(e) => setFolderPath(e.target.value)}
                placeholder="e.g. D:/Projects/Starq"
                className="flex-grow px-3 py-2 bg-brand-black border-[0.5px] border-white/5 rounded-lg text-sm text-white focus:outline-none focus:border-neutral-500 transition-all placeholder-neutral-600 font-medium"
              />
              <button
                type="button"
                onClick={handleBrowseFolder}
                className="flex items-center gap-1.5 px-3 py-2 bg-neutral-900 border-[0.5px] border-white/5 rounded-lg text-xs font-semibold text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                title="Browse Directory"
              >
                <Folder size={12} />
                <span>Browse</span>
              </button>
            </div>
          </div>

          {/* GitHub Repo URL Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-neutral-450">GitHub Repository URL</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-neutral-600 pointer-events-none">
                <Link size={12} />
              </span>
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="e.g. https://github.com/username/project (optional)"
                className="w-full pl-9 pr-3 py-2 bg-brand-black border-[0.5px] border-white/5 rounded-lg text-sm text-white focus:outline-none focus:border-neutral-500 transition-all placeholder-neutral-600 font-medium"
              />
            </div>
          </div>

          {/* Image Path Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-neutral-450">Project Cover Image</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={imagePath}
                onChange={(e) => setImagePath(e.target.value)}
                placeholder="e.g. starq.png (optional)"
                className="flex-grow px-3 py-2 bg-brand-black border-[0.5px] border-white/5 rounded-lg text-sm text-white focus:outline-none focus:border-neutral-500 transition-all placeholder-neutral-600 font-medium"
              />
              <button
                type="button"
                onClick={handleBrowseImage}
                className="flex items-center gap-1.5 px-3 py-2 bg-neutral-900 border-[0.5px] border-white/5 rounded-lg text-xs font-semibold text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                title="Browse Image"
              >
                <ImageIcon size={12} />
                <span>Browse</span>
              </button>
            </div>
            {imagePath && (
              <div className="mt-1 flex items-center justify-between p-2 rounded-lg bg-neutral-950 border-[0.5px] border-white/5 text-[10px] text-neutral-500">
                <span className="truncate max-w-[80%]">{imagePath}</span>
                <button
                  type="button"
                  onClick={() => setImagePath('')}
                  className="text-neutral-500 hover:text-red-400 font-semibold"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Technologies Tag Section */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-neutral-455">Technologies Used</label>
            <div className="flex flex-wrap gap-2 p-3 bg-brand-black border-[0.5px] border-white/5 rounded-lg">
              {TECH_ITEMS.map((tech) => {
                const isSelected = techStack.includes(tech.id)
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => handleToggleTech(tech.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border-[0.5px] text-xs transition-all ${
                      isSelected
                        ? 'bg-white text-black border-white font-extrabold shadow-clay-sm'
                        : 'bg-neutral-905 text-neutral-400 border-white/5 hover:border-white/10 hover:text-white'
                    }`}
                  >
                    <span className="flex-shrink-0">{tech.icon}</span>
                    <span>{tech.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Footer buttons */}
          <div className="mt-4 flex items-center justify-end gap-2 border-t-[0.5px] border-white/5 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-brand-black border-[0.5px] border-white/5 rounded-lg text-xs font-semibold text-neutral-450 hover:bg-neutral-950 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-white border-[0.5px] border-white rounded-lg text-xs font-extrabold text-black hover:bg-neutral-200 hover:border-neutral-200 transition-colors"
            >
              {project ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
