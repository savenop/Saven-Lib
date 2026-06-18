import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FolderOpen, Star } from 'lucide-react'
import { Project } from '../types'
import { ProjectInitials } from './ProjectInitials'
import { TECH_ITEMS } from './TechStackData'

interface ProjectCardProps {
  project: Project
  onOpenFolder: () => void
  onToggleFavorite: () => void
}

export function formatRelativeTime(dateString?: string): string | null {
  if (!dateString) return null
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  if (diffMs < 0) return 'Just now'

  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`

  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays === 1) return 'Yesterday'
  return `${diffDays}d ago`
}

// SpillButton component implements the curved rising wave "liquid spill" hover wash from the bottom
const SpillButton: React.FC<{
  onClick: (e: React.MouseEvent) => void
  icon: React.ReactNode
  label: string
  title: string
  disabled?: boolean
}> = ({ onClick, icon, label, title, disabled = false }) => {
  const [isHovered, setIsHovered] = useState(false)

  if (disabled) {
    return (
      <button
        disabled
        className="flex-grow flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border-[0.5px] border-white/5 bg-neutral-950/30 text-xs font-semibold text-neutral-600 cursor-not-allowed select-none"
        title="No link provided"
      >
        {icon}
        <span>{label}</span>
      </button>
    )
  }

  return (
    <motion.button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className="relative overflow-hidden flex-grow flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border-[0.5px] border-white/10 bg-neutral-950 text-xs font-semibold text-neutral-300 focus-visible:outline-none select-none"
      title={title}
    >
      {/* Liquid slide-up layer from bottom with curved dome flattening to 0% */}
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ y: '105%', borderRadius: '50% 50% 0 0' }}
        animate={{
          y: isHovered ? '0%' : '105%',
          borderRadius: isHovered ? '0%' : '50% 50% 0 0'
        }}
        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
        style={{ originY: 1 }}
      />

      {/* Label/Icon overlay with contrasting text color change */}
      <span
        className={`relative z-10 flex items-center gap-1.5 transition-colors duration-300 select-none ${
          isHovered ? 'text-black font-extrabold' : 'text-neutral-200'
        }`}
      >
        {icon}
        <span>{label}</span>
      </span>
    </motion.button>
  )
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenFolder,
  onToggleFavorite
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      const next = e.currentTarget.nextElementSibling as HTMLElement
      next?.focus()
      return
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = e.currentTarget.previousElementSibling as HTMLElement
      prev?.focus()
      return
    }

    if (e.key === 'Enter') {
      e.preventDefault()
      if (e.shiftKey) {
        onOpenFolder()
      } else {
        if (project.repoUrl) {
          window.open(project.repoUrl, '_blank')
        }
      }
    }
  }

  const relativeTime = formatRelativeTime(project.lastOpenedAt)
  const imageSrc = project.image ? `asset://${project.image}` : ''

  const handleOpenGithub = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (project.repoUrl) {
      window.open(project.repoUrl, '_blank')
    }
  }

  return (
    <motion.div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      layout
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group relative flex flex-col bg-transparent border-[0.5px] border-white/20 rounded-xl overflow-hidden focus-visible:ring-1 focus-visible:ring-white/40 focus-visible:outline-none transition-colors duration-300 hover:border-white/25 hover:shadow-sm opacity-100"
      style={{ opacity: 1 }}
    >
      {/* Pinned star icon badge at top right of image frame */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggleFavorite()
        }}
        className={`absolute top-5 right-5 z-20 p-2 rounded-lg border-[0.5px] transition-all duration-300 ${
          project.isPinned
            ? 'bg-white text-black border-white'
            : 'bg-black/60 text-neutral-450 border-white/10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 hover:bg-neutral-900 hover:text-white'
        }`}
        title={project.isPinned ? 'Unstar project' : 'Star project'}
      >
        <Star size={11} className={project.isPinned ? 'fill-current' : ''} />
      </button>

      {/* Padded image container: Takes 95% of card width, centers, and maintains 16:10 rectangular aspect ratio */}
      <div className="w-[95%] mx-auto mt-2.5 aspect-[16/10] overflow-hidden select-none">
        <div className="w-full h-full rounded-lg border-[2px] border-white/10 overflow-hidden relative bg-brand-black shadow-inner">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={project.name}
              className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
              draggable={false}
            />
          ) : (
            <ProjectInitials
              name={project.name}
              className="transition-transform duration-500 group-hover:scale-105"
            />
          )}
          {/* Subtle glass reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>

      {/* Info Card Content */}
      <div className="p-4 flex flex-col flex-grow min-h-[160px] justify-between">
        <div>
          {/* Header row: Name & Pinned Star indicator (if not hovered) */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold text-white tracking-tight line-clamp-1">
              {project.name}
            </h3>
            {relativeTime && (
              <span className="text-[10px] text-neutral-400 font-medium px-2 py-0.5 rounded-full bg-brand-black border-[0.5px] border-white/10 select-none flex-shrink-0">
                {relativeTime}
              </span>
            )}
          </div>

          <p className="text-xs text-neutral-200 line-clamp-2 mt-2 leading-relaxed min-h-[32px]">
            {project.description || 'No description provided.'}
          </p>

          {/* Technology Stack Badges Row */}
          {project.techStack && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3 select-none">
              {project.techStack.map((techId) => {
                const tech = TECH_ITEMS.find((t) => t.id === techId)
                if (!tech) return null
                return (
                  <div
                    key={techId}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-900 border-[0.5px] border-white/5 text-[9px] font-bold text-neutral-300 hover:text-white hover:border-white/10 transition-colors"
                    title={tech.name}
                  >
                    <span className="flex-shrink-0 flex items-center justify-center">
                      {tech.icon}
                    </span>
                    <span className="leading-none">{tech.name}</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Action Panel containing GitHub & Folder buttons with spill hover effects */}
        <div className="mt-4 border-t-[0.5px] border-white/10 pt-3 flex items-center gap-2">
          <SpillButton
            onClick={handleOpenGithub}
            icon={
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            }
            label="GitHub"
            title="Open Repository in Browser"
            disabled={!project.repoUrl}
          />

          <SpillButton
            onClick={(e) => {
              e.stopPropagation()
              onOpenFolder()
            }}
            icon={<FolderOpen size={12} />}
            label="Folder"
            title="Open Folder (Shift+Enter)"
          />
        </div>
      </div>
    </motion.div>
  )
}
