import { app, shell, BrowserWindow, ipcMain, protocol, net, dialog } from 'electron'
import { join, basename } from 'path'
import { existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'fs'
import { exec } from 'child_process'
import { pathToFileURL } from 'url'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'

// Register custom asset protocol to allow loading local user cover images safely in standard <img> tags
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'asset',
    privileges: {
      secure: true,
      standard: true,
      supportFetchAPI: true,
      bypassCSP: true,
      stream: true
    }
  }
])

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1080,
    height: 760,
    minWidth: 800,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    title: 'Saven Lib',
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.savenlib.app')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // Register custom asset protocol handler
  protocol.handle('asset', (request) => {
    let filePath = decodeURIComponent(request.url.replace(/^asset:\/\//, ''))
    // Remove leading slash on Windows (e.g. /C:/Users/...)
    if (process.platform === 'win32' && filePath.startsWith('/')) {
      filePath = filePath.slice(1)
    }
    return net.fetch(pathToFileURL(filePath).toString())
  })

  const dataPath = join(app.getPath('userData'), 'projects.json')

  // 1. Get Projects
  ipcMain.handle('get-projects', async () => {
    try {
      if (existsSync(dataPath)) {
        const data = readFileSync(dataPath, 'utf-8')
        return JSON.parse(data)
      }
      return []
    } catch (e) {
      console.error('Failed to get projects:', e)
      return []
    }
  })

  // 2. Save Projects
  ipcMain.handle('save-projects', async (_, projects) => {
    try {
      writeFileSync(dataPath, JSON.stringify(projects, null, 2), 'utf-8')
      return { success: true }
    } catch (e) {
      console.error('Failed to save projects:', e)
      return { success: false, error: String(e) }
    }
  })

  // 3. Open Folder in Explorer
  ipcMain.handle('open-folder', async (_, path) => {
    try {
      const err = await shell.openPath(path)
      if (err) {
        return { success: false, error: err }
      }
      return { success: true }
    } catch (e) {
      return { success: false, error: String(e) }
    }
  })

  // 4. Open in VS Code (code "path") with local install fallback
  ipcMain.handle('open-vs-code', async (_, folderPath) => {
    return new Promise((resolve) => {
      // We use child_process.exec with manual double quoting. This ensures cmd.exe receives
      // a single correctly formatted string, bypassing Node spawn's shell quoting conflicts.
      const command = `code -n "${folderPath}"`

      exec(command, (err) => {
        if (err) {
          console.log('Global code exec failed, trying fallback...', err)
          tryFallback()
        } else {
          resolve({ success: true })
        }
      })

      function tryFallback(): void {
        if (process.platform === 'win32') {
          const localAppData = process.env.LOCALAPPDATA
          if (localAppData) {
            const vsCodePath = join(
              localAppData,
              'Programs',
              'Microsoft VS Code',
              'bin',
              'code.cmd'
            )
            if (existsSync(vsCodePath)) {
              const fallbackCommand = `"${vsCodePath}" -n "${folderPath}"`
              exec(fallbackCommand, (fErr) => {
                if (fErr) {
                  resolve({
                    success: false,
                    error: `VS Code fallback launch failed: ${fErr.message}`
                  })
                } else {
                  resolve({ success: true })
                }
              })
              return
            }
          }
        }
        resolve({
          success: false,
          error: 'VS Code was not found in environment PATH or standard installation directories.'
        })
      }
    })
  })

  // 5. Select Directory Picker
  ipcMain.handle('select-directory', async () => {
    const focusedWindow = BrowserWindow.getFocusedWindow()
    if (!focusedWindow) return null
    const result = await dialog.showOpenDialog(focusedWindow, {
      properties: ['openDirectory', 'createDirectory'],
      title: 'Select Project Directory'
    })
    if (result.canceled) return null
    return result.filePaths[0]
  })

  // 6. Select Image File Picker (copies to local projects-images directory)
  ipcMain.handle('select-image', async () => {
    const focusedWindow = BrowserWindow.getFocusedWindow()
    if (!focusedWindow) return null
    const result = await dialog.showOpenDialog(focusedWindow, {
      properties: ['openFile'],
      filters: [{ name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'] }],
      title: 'Select Project Cover Image'
    })
    if (result.canceled) return null

    try {
      const originalPath = result.filePaths[0]
      const destDir = join(app.getPath('userData'), 'project-images')
      if (!existsSync(destDir)) {
        mkdirSync(destDir, { recursive: true })
      }
      const filename = `${Date.now()}_${basename(originalPath)}`
      const destPath = join(destDir, filename)
      copyFileSync(originalPath, destPath)
      return destPath
    } catch (e) {
      console.error('Failed to copy selected cover image:', e)
      return null
    }
  })

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
