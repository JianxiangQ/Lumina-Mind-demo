import { app, BrowserWindow, ipcMain } from "electron";
import * as path from "path";
import { spawn } from "child_process";

let mainWindow: BrowserWindow | null = null;
let serverProcess: any = null;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (process.env.NODE_ENV === "development") {
    mainWindow.loadURL("http://localhost:3000");
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, "../web/out/index.html"));
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

function startServer(): void {
  if (serverProcess) return;

  serverProcess = spawn("npm", ["run", "server"], {
    cwd: path.join(__dirname, "../.."),
    shell: true,
  });

  serverProcess.stdout?.on("data", (data: Buffer) => {
    console.log(`Server: ${data}`);
  });

  serverProcess.stderr?.on("data", (data: Buffer) => {
    console.error(`Server Error: ${data}`);
  });
}

function stopServer(): void {
  if (serverProcess) {
    serverProcess.kill();
    serverProcess = null;
  }
}

app.whenReady().then(() => {
  startServer();
  setTimeout(() => {
    createWindow();
  }, 2000);
});

app.on("window-all-closed", () => {
  stopServer();
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

ipcMain.handle("get-app-version", () => {
  return app.getVersion();
});

ipcMain.handle("minimize-window", () => {
  mainWindow?.minimize();
});

ipcMain.handle("maximize-window", () => {
  if (mainWindow?.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow?.maximize();
  }
});

ipcMain.handle("close-window", () => {
  mainWindow?.close();
});
