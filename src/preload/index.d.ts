import { ElectronAPI } from '@electron-toolkit/preload'

export interface SavenLibAPI {
  getProjects: () => Promise<any[]>
  saveProjects: (projects: any[]) => Promise<{ success: boolean; error?: string }>
  openFolder: (path: string) => Promise<{ success: boolean; error?: string }>
  openInVSCode: (path: string) => Promise<{ success: boolean; error?: string }>
  selectDirectory: () => Promise<string | null>
  selectImage: () => Promise<string | null>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: SavenLibAPI
  }
}
