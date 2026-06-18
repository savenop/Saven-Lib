import React from 'react'

export interface TechItem {
  id: string
  name: string
  icon: React.ReactNode
}

export const TECH_ITEMS: TechItem[] = [
  {
    id: 'react',
    name: 'React',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="-11.5 -10.23 23 20.46" fill="none">
        <circle r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: (
      <svg className="w-3.5 h-3.5 rounded-xs" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" fill="#3178C6" rx="3" />
        <path
          d="M19.338 18.062c0 .858-.387 1.485-1.077 1.916-.549.336-1.305.5-2.14.5-1.348 0-2.32-.55-2.808-1.636l1.558-.962c.319.59.818.916 1.458.916.51 0 .81-.231.81-.692 0-.433-.277-.655-1.201-1.047-1.373-.598-2.308-1.202-2.308-2.712 0-1.492 1.102-2.52 2.876-2.52 1.21 0 2.113.385 2.585 1.212l-1.442.977c-.27-.406-.65-.598-1.166-.598-.46 0-.72.191-.72.542 0 .366.221.547.981.865 1.587.658 2.27 1.293 2.27 2.781zm-8.538-7.868h-2.92v8.289H5.856V10.194H2.94V8.4h7.86v1.794z"
          fill="#FFFFFF"
        />
      </svg>
    )
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="#38BDF8">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.57.89 2.29 1.62 1.41 1.43 2.77 2.81 5.75 2.81 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.57-.89-2.29-1.62-1.41-1.44-2.77-2.82-5.75-2.82zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.57.89 2.29 1.62 1.41 1.43 2.77 2.81 5.75 2.81 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.57-.89-2.29-1.62-1.41-1.44-2.77-2.82-5.75-2.82z" />
      </svg>
    )
  },
  {
    id: 'node',
    name: 'Node.js',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="#339933">
        <path d="M12.02 0a.75.75 0 00-.37.1l-9 5.2a.75.75 0 00-.38.65v10.4a.75.75 0 00.38.65l9 5.2c.23.13.51.13.74 0l9-5.2a.75.75 0 00.38-.65V5.95a.75.75 0 00-.38-.65l-9-5.2a.75.75 0 00-.37-.1zm-.02 2.2l7.5 4.3v8.7l-7.5 4.3-7.5-4.3v-8.7L12 2.2zm0 3.8a6 6 0 100 12 6 6 0 000-12z" />
      </svg>
    )
  },
  {
    id: 'next',
    name: 'Next.js',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11.5" fill="#000000" stroke="#333" strokeWidth="0.5" />
        <path
          d="M17.97 18.03l-5.64-7.29v7.29H10.4V8.4h1.74l5.35 6.91V8.4h1.93v9.63h-1.45z"
          fill="#FFFFFF"
        />
      </svg>
    )
  },
  {
    id: 'vite',
    name: 'Vite',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="viteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BD34FE" />
            <stop offset="100%" stopColor="#41D1FF" />
          </linearGradient>
        </defs>
        <path d="M19.85 2.25L12 16L4.15 2.25h15.7M24 0H0l12 21L24 0z" fill="url(#viteGradient)" />
        <path d="M12 8.5L9.5 13h5L12 17.5l4.5-6.5h-5L12 8.5z" fill="#FFD62E" />
      </svg>
    )
  },
  {
    id: 'html',
    name: 'HTML5',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0z" fill="#E34F26" />
        <path d="M12 21.8l6.8-2.2 1.7-17.5H12v19.7z" fill="#EF652A" />
        <path d="M12 6.1v3h4.9l-.3 3-4.6 1.5V6.1z" fill="#EBEBEB" />
        <path d="M12 13.6l-4.6-1.5-.3-2.9h3V6.1H6.8l.6 5.9 4.6 1.6z" fill="#FFFFFF" />
      </svg>
    )
  },
  {
    id: 'css',
    name: 'CSS3',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0z" fill="#1572B6" />
        <path d="M12 21.8l6.8-2.2 1.7-17.5H12v19.7z" fill="#33A9DC" />
        <path d="M12 6.1v3.3h4.9l-.5 4.9-4.4 1.5V6.1z" fill="#EBEBEB" />
        <path d="M12 14.3l-4.1-1.3-.3-2.9h3V6.1H6.8l.6 5.9 4.6 1.6z" fill="#FFFFFF" />
      </svg>
    )
  },
  {
    id: 'python',
    name: 'Python',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 0C5.38 0 5 3.5 5 5v2h7v1H5c-2.76 0-5 2.24-5 5s2.24 5 5 5h2v-2c0-2.76 2.24-5 5-5h7c2.76 0 5-2.24 5-5s-2.24-5-5-5h-2V5c0-1.5-.62-5-5-5zm-3 2.5c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"
          fill="#3776AB"
        />
        <path
          d="M12 24c6.62 0 7-3.5 7-5v-2h-7v-1h7c2.76 0 5-2.24 5-5s-2.24-5-5-5h-2v2c0 2.76-2.24 5-5 5H5c-2.76 0-5 2.24-5 5s2.24 5 5 5h2v-2c0 1.5.62 5 5 5zm3-2.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"
          fill="#FFD43B"
        />
      </svg>
    )
  },
  {
    id: 'rust',
    name: 'Rust',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="#DEA584">
        <path d="M12 0a12 12 0 00-4 23.3V21a10 10 0 118 0v2.3A12 12 0 0012 0zm0 4a8 8 0 100 16 8 8 0 000-16z" />
      </svg>
    )
  },
  {
    id: 'go',
    name: 'Go',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <path
          d="M10.15 13.06c0 2.4-1.6 3.94-4.25 3.94C2.98 17 1 15 1 12s1.95-5 4.9-5c2.3 0 3.75 1.25 4.15 2.7h-2.5c-.35-.75-.95-1.15-1.75-1.15-1.45 0-2.3 1.15-2.3 3.45s.85 3.45 2.3 3.45c.85 0 1.5-.45 1.8-1.25H6v-1.85h4.15v1.72zm11.95.84c0 1.95-1.45 3.1-3.4 3.1s-3.4-1.15-3.4-3.1v-3.8c0-1.95 1.45-3.1 3.4-3.1s3.4 1.15 3.4 3.1v3.8zm-2.45-3.8c0-.75-.4-1.15-.95-1.15s-.95.4-.95 1.15v3.8c0 .75.4 1.15.95 1.15s.95-.4.95-1.15v-3.8z"
          fill="#00ADD8"
        />
      </svg>
    )
  },
  {
    id: 'framer-motion',
    name: 'Framer Motion',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <path d="M12 0L24 12H12L0 24V12H12L12 0z" fill="url(#framerMotionGrad)" />
        <defs>
          <linearGradient id="framerMotionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF007A" />
            <stop offset="50%" stopColor="#7B00FF" />
            <stop offset="100%" stopColor="#00F0FF" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'gsap',
    name: 'GSAP',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" stroke="#88CE02" strokeWidth="2" />
        <path d="M16 12h-4v2h2v1a3 3 0 110-6h1V7a5 5 0 101 5z" fill="#88CE02" />
      </svg>
    )
  },
  {
    id: 'electron',
    name: 'Electron',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#47848F"
          strokeWidth="1.5"
          transform="rotate(30 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#47848F"
          strokeWidth="1.5"
          transform="rotate(90 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#47848F"
          strokeWidth="1.5"
          transform="rotate(150 12 12)"
        />
        <circle cx="12" cy="12" r="2.2" fill="#47848F" />
      </svg>
    )
  }
]
