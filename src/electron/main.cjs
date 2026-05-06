const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");
const os = require("os");
const fs = require("fs");
const { spawn } = require("child_process");

const isDev = !app.isPackaged;
const appMap = {
  chrome: "chrome",
  "google chrome": "chrome",
  vscode: "code",
  "vs code": "code",
  "visual studio code": "code",
  spotify: "spotify",
  notepad: "notepad",
  calculator: "calc",
  calc: "calc",
  explorer: "explorer",
  terminal: "wt",
  powershell: "powershell"
};

function createWindow() {
  const win = new BrowserWindow({
    width: 1380,
    height: 900,
    minWidth: 1080,
    minHeight: 720,
    title: "Astra Gemini Assistant",
    backgroundColor: "#05040a",
    titleBarStyle: "hiddenInset",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (isDev) {
    win.loadURL("http://localhost:3000");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(path.join(__dirname, "../../out/index.html"));
  }
}

app.whenReady().then(createWindow);
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("assistant:execute-action", async (_event, action) => {
  try {
    const result = await executeAction(action);
    return { ok: true, message: result };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : "Automation failed" };
  }
});

ipcMain.handle("assistant:recent-files", async () => {
  const downloads = path.join(os.homedir(), "Downloads");
  return safeList(downloads).slice(0, 20);
});

async function executeAction(action) {
  switch (action.action) {
    case "open_website":
      await shell.openExternal(ensureUrl(action.url));
      return `Opened ${action.url}`;
    case "google_search":
      await shell.openExternal(`https://www.google.com/search?q=${encodeURIComponent(action.query)}`);
      return `Searching Google for ${action.query}`;
    case "whatsapp_message":
      await shell.openExternal(`https://web.whatsapp.com/send?text=${encodeURIComponent(action.message)}`);
      return `Opened WhatsApp Web for ${action.contact || "selected contact"}`;
    case "open_app":
      launchApp(action.app);
      return `Launching ${action.app}`;
    case "open_folder":
      await shell.openPath(resolveFolder(action.path));
      return `Opened ${action.path}`;
    case "file_search": {
      const found = searchFiles(action.query, action.root);
      if (found[0]) await shell.showItemInFolder(found[0]);
      return found.length ? `Found ${found.length} file(s). Showing first result.` : "No matching files found.";
    }
    case "system":
      return systemInfo(action.command);
    default:
      return "No desktop action required.";
  }
}

function launchApp(name = "") {
  const normalized = String(name).toLowerCase().trim();
  const command = appMap[normalized] || normalized;
  if (!/^[\w .-]+$/.test(command)) throw new Error("Unsupported app name.");
  const child = spawn(command, [], { detached: true, stdio: "ignore", shell: process.platform === "win32" });
  child.unref();
}

function ensureUrl(url) {
  const value = String(url || "https://google.com");
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function resolveFolder(folder) {
  const home = os.homedir();
  const known = {
    home,
    downloads: path.join(home, "Downloads"),
    documents: path.join(home, "Documents"),
    desktop: path.join(home, "Desktop")
  };
  return known[String(folder).toLowerCase()] || path.resolve(home, String(folder || ""));
}

function searchFiles(query, root) {
  const base = root ? resolveFolder(root) : os.homedir();
  const needle = String(query || "").toLowerCase();
  const results = [];
  walk(base, results, needle, 0);
  return results.slice(0, 30);
}

function walk(folder, results, needle, depth) {
  if (depth > 4 || results.length > 30) return;
  for (const entry of safeList(folder)) {
    const fullPath = path.join(folder, entry);
    try {
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) walk(fullPath, results, needle, depth + 1);
      else if (entry.toLowerCase().includes(needle)) results.push(fullPath);
    } catch {
      // Ignore protected or transient files.
    }
  }
}

function safeList(folder) {
  try {
    return fs.readdirSync(folder);
  } catch {
    return [];
  }
}

function systemInfo(command) {
  if (command === "date") return new Date().toLocaleDateString();
  if (command === "battery") return "Battery details are available through Windows quick settings.";
  return new Date().toLocaleTimeString();
}
