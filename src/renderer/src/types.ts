export interface Project {
  id: string
  name: string
  description: string
  image: string // Absolute file path of the copied project image
  folderPath: string
  isPinned: boolean
  lastOpenedAt?: string // ISO string representation of when it was last opened
  repoUrl?: string // Optional GitHub repository link
  techStack?: string[] // Array of selected technology IDs
}
