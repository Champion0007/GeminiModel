const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAssistant", {
  platform: process.platform,
  executeAction: (action) => ipcRenderer.invoke("assistant:execute-action", action),
  getRecentFiles: () => ipcRenderer.invoke("assistant:recent-files")
});
