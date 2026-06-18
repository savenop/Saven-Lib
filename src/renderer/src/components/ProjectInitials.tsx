import React from 'react'

interface ProjectInitialsProps {
  name: string
  className?: string
}

export const ProjectInitials: React.FC<ProjectInitialsProps> = ({ name, className = '' }) => {
  const initials =
    name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'P'

  return (
    <div
      className={`w-full h-full flex items-center justify-center rounded-lg border-[0.5px] border-white/10 shadow-clay-sm select-none ${className}`}
      style={{
        background: 'radial-gradient(circle at 30% 30%, #333333 0%, #1a1a1a 100%)'
      }}
    >
      <span className="text-3xl font-extrabold text-white tracking-wider select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
        {initials}
      </span>
    </div>
  )
}
