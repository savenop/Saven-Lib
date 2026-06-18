import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Edit2, Trash2, Check, AlertTriangle } from 'lucide-react'
import { Project } from '../types'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  projects: Project[]
  onEdit: (project: Project) => void
  onDelete: (id: string) => void
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  projects,
  onEdit,
  onDelete
}) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Glassmorphic backdrop */}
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
        className="relative w-full max-w-2xl overflow-hidden bg-brand-nearBlack border-[0.5px] border-white/10 rounded-xl shadow-clay-lg z-10 text-left flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-[0.5px] border-white/5">
          <div>
            <h2 className="text-base font-bold text-neutral-100 tracking-tight">
              Library Settings
            </h2>
            <p className="text-[10px] text-neutral-500 font-semibold mt-0.5">
              Edit descriptions, paths, covers, or clean up projects.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border-[0.5px] border-white/5 text-neutral-400 hover:text-white hover:bg-neutral-900 hover:border-white/10 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Project Manager List */}
        <div className="p-6 overflow-y-auto flex-grow flex flex-col gap-3 max-h-[500px]">
          {projects.length === 0 ? (
            <div className="text-center py-12 border-[0.5px] border-dashed border-white/5 rounded-xl bg-brand-black/20 text-neutral-500 text-xs">
              No projects in Saven Lib to manage.
            </div>
          ) : (
            <div className="flex flex-col border-[0.5px] border-white/5 rounded-xl divide-y divide-white/5 bg-brand-black/20 overflow-hidden">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-white/[0.01]"
                >
                  {/* Left: Project detail */}
                  <div className="flex items-center gap-3 min-w-0 flex-grow">
                    <div className="w-9 h-9 rounded-md border-[0.5px] border-white/5 bg-neutral-950 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-neutral-400 select-none overflow-hidden">
                      {project.image ? (
                        <img
                          src={`asset://${project.image}`}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        project.name.slice(0, 2).toUpperCase()
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-neutral-200 truncate">
                        {project.name}
                      </h4>
                      <p className="text-[10px] text-neutral-550 truncate font-mono mt-0.5">
                        {project.folderPath}
                      </p>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center justify-end gap-2 flex-shrink-0">
                    <AnimatePresence mode="wait">
                      {confirmDeleteId !== project.id ? (
                        <motion.div
                          key="normal-actions"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="flex gap-2"
                        >
                          <button
                            onClick={() => onEdit(project)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-[0.5px] border-white/5 bg-neutral-950 text-[10px] font-bold text-neutral-300 hover:bg-white hover:text-black hover:border-white transition-all"
                            title="Edit project details"
                          >
                            <Edit2 size={11} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(project.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-[0.5px] border-white/5 bg-neutral-950 text-[10px] font-bold text-neutral-450 hover:bg-red-950/20 hover:text-red-400 hover:border-red-900/40 transition-all"
                            title="Delete project"
                          >
                            <Trash2 size={11} />
                            <span>Delete</span>
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="confirm-actions"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="flex items-center gap-2"
                        >
                          <span className="text-[10px] text-red-500 font-bold flex items-center gap-1">
                            <AlertTriangle size={11} />
                            Confirm?
                          </span>
                          <button
                            onClick={() => {
                              onDelete(project.id)
                              setConfirmDeleteId(null)
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600 border-[0.5px] border-red-550 text-[10px] font-extrabold text-white hover:bg-red-500 transition-colors"
                          >
                            <Check size={11} />
                            <span>Delete</span>
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-neutral-900 border-[0.5px] border-white/5 text-[10px] font-bold text-neutral-400 hover:text-white transition-colors"
                          >
                            Cancel
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
