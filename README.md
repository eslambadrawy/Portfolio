# Eslam Badrawy Samy — Portfolio Website

Personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## How to Run Locally

> **Important:** Because this is a React + Vite project, do **not** open `index.html` directly by double-clicking it. It must be served through the Vite dev server (or built to `dist/`).

### Option 1: Double-Click Launcher (Easiest on Windows)
Double-click [`start-dev.bat`](start-dev.bat) in the project folder. It automatically runs `npm.cmd run dev` and opens your browser.

### Option 2: VS Code Terminal (PowerShell)
In Windows PowerShell, use `npm.cmd` (avoids PowerShell script execution policy blocks on `npm.ps1`):

```powershell
npm.cmd install
npm.cmd run dev
```

Then open **http://localhost:5173** in your browser.

*(If `npm.cmd` is not recognized in VS Code, restart VS Code after installing Node.js or run `$env:PATH = "C:\Program Files\nodejs;" + $env:PATH` first.)*

### Option 3: Production Build & Preview

```powershell
npm.cmd run build
npm.cmd run preview
```

---

## Customizing Content

- **Personal Info, Profile Photo & Education**: Edit [`src/data/personalInfo.js`](src/data/personalInfo.js) (profile image stored at [`src/assets/images/profile.jpg`](src/assets/images/profile.jpg)).
- **Technical Skills**: Edit [`src/data/skills.js`](src/data/skills.js).
- **Projects**: Add project objects to [`src/data/projects.js`](src/data/projects.js).
