import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Sparkles, AlertCircle, Settings } from 'lucide-react'
import { Project } from './types'
import { ProjectCard } from './components/ProjectCard'
import { ProjectModal } from './components/ProjectModal'
import { SettingsModal } from './components/SettingsModal'

export default function App(): React.JSX.Element {
  const [projects, setProjects] = useState<Project[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const searchInputRef = useRef<HTMLInputElement>(null)

  // Load projects on startup
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await window.api.getProjects()
        setProjects(sortProjects(data))
      } catch (err) {
        console.error('Failed to fetch projects:', err)
      }
    }
    fetchProjects()
  }, [])

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Ctrl + K to focus search
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
      // Ctrl + N to open new project modal
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        handleOpenAddModal()
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  // Helper to sort projects (Pinned first, then recently opened, then alphabetically)
  const sortProjects = (list: Project[]): Project[] => {
    return [...list].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1

      if (a.lastOpenedAt && b.lastOpenedAt) {
        return new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime()
      }
      if (a.lastOpenedAt) return -1
      if (b.lastOpenedAt) return 1

      return a.name.localeCompare(b.name)
    })
  }

  // Save projects to file storage
  const saveProjectsList = async (newList: Project[]) => {
    setProjects(newList)
    const res = await window.api.saveProjects(newList)
    if (!res.success) {
      showErrorAlert(`Failed to save project data: ${res.error}`)
    }
  }

  const showErrorAlert = (msg: string) => {
    setErrorMessage(msg)
    setTimeout(() => {
      setErrorMessage(null)
    }, 4000)
  }

  // Open Explorer folder handler
  const handleOpenFolder = async (project: Project) => {
    try {
      const res = await window.api.openFolder(project.folderPath)
      if (res.success) {
        // Update recently opened timestamp
        const updatedList = projects.map((p) =>
          p.id === project.id ? { ...p, lastOpenedAt: new Date().toISOString() } : p
        )
        await saveProjectsList(sortProjects(updatedList))
      } else {
        showErrorAlert(res.error || 'Failed to open folder in File Explorer.')
      }
    } catch (err) {
      showErrorAlert(`Unexpected error: ${err}`)
    }
  }

  // Toggle favorite / starred status
  const handleToggleFavorite = async (project: Project) => {
    const updatedList = projects.map((p) =>
      p.id === project.id ? { ...p, isPinned: !p.isPinned } : p
    )
    await saveProjectsList(sortProjects(updatedList))
  }

  // Delete project handler
  const handleDeleteProject = async (id: string) => {
    const updatedList = projects.filter((p) => p.id !== id)
    await saveProjectsList(updatedList)
  }

  // Add Project Trigger
  const handleOpenAddModal = () => {
    setEditingProject(undefined)
    setIsModalOpen(true)
  }

  // Edit Project Trigger (closes settings first for visual flow)
  const handleOpenEditModal = (project: Project) => {
    setEditingProject(project)
    setIsSettingsOpen(false)
    setIsModalOpen(true)
  }

  // Form submission handler
  const handleSaveProject = async (data: {
    name: string
    description: string
    image: string
    folderPath: string
    repoUrl: string
    techStack: string[]
  }) => {
    if (editingProject) {
      const updatedList = projects.map((p) => (p.id === editingProject.id ? { ...p, ...data } : p))
      await saveProjectsList(sortProjects(updatedList))
    } else {
      const newProject: Project = {
        id: Date.now().toString(),
        name: data.name,
        description: data.description,
        image: data.image,
        folderPath: data.folderPath,
        repoUrl: data.repoUrl,
        techStack: data.techStack,
        isPinned: false
      }
      await saveProjectsList(sortProjects([...projects, newProject]))
    }
    setIsModalOpen(false)
  }

  // Instantly filter projects using search query
  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const favoriteCount = projects.filter((p) => p.isPinned).length

  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col font-sans select-none overflow-x-hidden">
      {/* Top Banner Error messages */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3 bg-red-950/45 border-[0.5px] border-white/5 text-red-400 rounded-lg text-xs shadow-clay-lg backdrop-blur-md"
          >
            <AlertCircle size={14} className="flex-shrink-0" />
            <span>{errorMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header Container */}
      <header className="border-b-[0.5px] border-white/5 bg-brand-nearBlack/20 backdrop-blur-md sticky top-0 z-30 px-6 md:px-12 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Logo and Stats */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-white font-sans">
                Saven Lib
              </span>
              <span className="text-[9px] text-neutral-500 font-bold border-[0.5px] border-white/5 px-1.5 py-0.25 rounded-md bg-neutral-950 select-none">
                v1.0.0
              </span>
            </div>
            <p className="text-[11px] text-neutral-500 font-semibold flex items-center gap-1.5 mt-0.5">
              <span>
                {projects.length} {projects.length === 1 ? 'Project' : 'Projects'}
              </span>
              <span className="text-neutral-800">•</span>
              <span>
                {favoriteCount} {favoriteCount === 1 ? 'Favorite' : 'Favorites'}
              </span>
            </p>
          </div>
        </div>

        {/* Search, Settings, and Action items */}
        <div className="flex items-center gap-3">
          {/* Grayscale Search bar with thin low-opacity border */}
          <div className="relative w-64 md:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center text-neutral-500 pointer-events-none">
              <Search size={14} />
            </span>
            <input
              id="search-input"
              ref={searchInputRef}
              type="text"
              placeholder="Search library..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-14 py-2 bg-brand-nearBlack border-[0.5px] border-white/5 rounded-lg text-xs text-neutral-200 focus:outline-none focus:border-neutral-500 focus:text-white focus:ring-1 focus:ring-neutral-500/10 placeholder-neutral-600 transition-all font-medium"
            />
            {/* keyboard shortcut pill */}
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-neutral-600 font-bold border-[0.5px] border-white/5 px-1.5 py-0.5 rounded bg-brand-black select-none pointer-events-none">
              Ctrl K
            </span>
          </div>

          {/* Library settings gear button */}
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 bg-neutral-900 border-[0.5px] border-white/5 text-neutral-400 rounded-lg hover:text-white hover:bg-neutral-800 transition-all duration-200"
            title="Manage library projects"
          >
            <Settings size={14} />
          </button>

          {/* New Project trigger */}
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-3 py-2 bg-white border-[0.5px] border-white text-xs font-bold text-black rounded-lg hover:bg-neutral-250 hover:border-neutral-250 hover:shadow-clay-sm transition-all duration-200"
            title="Create Project (Ctrl+N)"
          >
            <Plus size={14} />
            <span className="hidden sm:inline">Add Project</span>
          </button>
        </div>
      </header>

      {/* Main Grid View */}
      <main className="flex-grow px-6 md:px-12 py-8 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div
              key="projects-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenFolder={() => handleOpenFolder(project)}
                  onToggleFavorite={() => handleToggleFavorite(project)}
                />
              ))}
            </motion.div>
          ) : (
            /* Empty state */
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center py-24 px-4 border-[0.5px] border-dashed border-white/5 rounded-2xl bg-brand-nearBlack/10 backdrop-blur-xs text-center max-w-md mx-auto mt-12"
            >
              <div className="p-3 bg-neutral-900 border-[0.5px] border-white/5 rounded-xl mb-4 text-neutral-400">
                <Sparkles size={20} className="animate-pulse" />
              </div>
              <h3 className="text-sm font-bold text-neutral-200 mb-1">
                {projects.length === 0 ? 'No projects yet' : 'No matches found'}
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed mb-6 max-w-xs">
                {projects.length === 0
                  ? 'Create your first project to organize your local development directory.'
                  : `We couldn't find any projects matching "${searchQuery}"`}
              </p>

              {projects.length === 0 ? (
                <button
                  onClick={handleOpenAddModal}
                  className="flex items-center gap-1.5 px-4 py-2 bg-white text-xs font-bold text-black border-[0.5px] border-white rounded-lg hover:bg-neutral-250 transition-colors"
                >
                  <Plus size={14} />
                  <span>Create first project</span>
                </button>
              ) : (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3.5 py-1.5 bg-neutral-900 border-[0.5px] border-white/5 text-xs font-bold text-neutral-300 rounded-lg hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  Clear search
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer shortcut hints with ultra-thin and low opacity borders */}
      <footer className="border-t-[0.5px] border-white/5 bg-brand-black px-6 md:px-12 py-4 flex items-center justify-center sm:justify-between text-[10px] text-neutral-600 select-none">
        <div className="hidden sm:flex items-center gap-4">
          <span className="flex items-center gap-1">
            <kbd className="bg-brand-nearBlack px-1.5 py-0.5 rounded border-[0.5px] border-white/5 font-mono text-[9px]">
              Tab
            </kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-brand-nearBlack px-1.5 py-0.5 rounded border-[0.5px] border-white/5 font-mono text-[9px]">
              Enter
            </kbd>
            VS Code
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-brand-nearBlack px-1.5 py-0.5 rounded border-[0.5px] border-white/5 font-mono text-[9px]">
              Shift+Enter
            </kbd>
            Open Folder
          </span>
        </div>
        <div>Saven Lib • Offline Library</div>
      </footer>

      {/* Project Creation/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <ProjectModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSaveProject}
            project={editingProject}
          />
        )}
      </AnimatePresence>

      {/* Library Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsModal
            isOpen={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
            projects={projects}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteProject}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
