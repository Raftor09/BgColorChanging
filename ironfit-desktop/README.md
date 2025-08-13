# IronFit Gym Management – Desktop (Electron + React)

Desktop app version of the provided IronFit UI. Includes Excel import/export.

## Folder structure

```
ironfit-desktop/
  electron/
    main.js        # Electron main process (window + IPC)
    preload.js     # Safe bridge APIs exposed to renderer
  src/
    components/
      AdminManager.jsx
      BranchForm.jsx
      BranchList.jsx
      Dashboard.jsx
      Login.jsx
      Modal.jsx
      PlanManager.jsx
      Reports.jsx
      Settings.jsx
      StudentForm.jsx
      StudentList.jsx
      Logo.jsx
    store/
      data.js      # in-memory store + helpers
    App.jsx        # Root component (import/export wired here)
    main.jsx       # React entry point
    index.html     # Vite HTML template
    styles.css     # Styles (ported)
  package.json
  vite.config.js
  README.md
```

## Prerequisites
- Node.js 18+ (recommended 20+)
- npm 9+

## Install

```bash
cd ironfit-desktop
npm install
```

## Run (development)

```bash
npm run dev
```
- This starts Vite (port 5173) and launches Electron. The window auto-reloads on changes.

## Build installers

```bash
npm run build
```
- Output artifacts will be created by electron-builder for your platform (Linux AppImage, Windows NSIS, macOS DMG).
- On Linux, you may need additional system deps (e.g., `libnss3`, `libatk1.0-0`, `libx11-xcb1`). Use your distro package manager if the binary complains.

## Excel import/export

- Buttons are available in the top nav: “Import Excel” and “Export Excel”.
- The Excel file uses 4 sheets:
  - `users`: role, username, password, name, branchId
  - `branches`: id, name
  - `plans`: id, name, price
  - `students`: id, name, sex, age, location, phone, weight, height, plan, start, end, branchId, active
- Dates in `students.start` and `students.end` are stored as ISO `YYYY-MM-DD`. If you import from Excel with date cells, they will be converted automatically.
- Import replaces in-memory data for this session. If no admin exists after import, a default admin is injected: username `admin`, password `admin`.

## Notes
- Data is in-memory only (no DB). Import/export is the way to persist/share.
- Passwords are plain text for demo simplicity — not for production.
- If you want to persist to a file automatically, you can add autosave in the main process and write JSON alongside the Excel file.