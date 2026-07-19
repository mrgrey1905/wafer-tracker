// main.js — Electron main process
// Mở index.html (nhật ký rèn ngôn ngữ) trong một cửa sổ desktop độc lập.

const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 760,
    minHeight: 560,
    backgroundColor: "#E4E9EC", // trùng --paper (chế độ sáng) để tránh nháy trắng lúc mở
    icon: path.join(__dirname, "build", "icon.png"),
    autoHideMenuBar: true, // ẩn menu bar mặc định (File/Edit/View...) cho gọn như 1 app thật
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
    },
  });

  mainWindow.loadFile("index.html");

  // Mở link ngoài (nếu có) bằng trình duyệt mặc định thay vì trong cửa sổ app
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// Bỏ hẳn menu mặc định (File/Edit/View/Window/Help) — không cần cho app dạng tracker này
Menu.setApplicationMenu(null);

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
