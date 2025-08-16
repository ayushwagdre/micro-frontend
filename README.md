# Microfrontend Demo (React + Webpack 5 Module Federation)

This repo contains **two independent apps**:

- **navbar-app** (port **3001**) — exposes a `Navbar` React component via Module Federation.
- **home-app** (port **3000**) — consumes `Navbar` from `navbar-app` and renders it.

## Prerequisites
- Node.js 18+

## Run locally

Open two terminals:

### 1) Start navbar-app
```bash
cd navbar-app
npm install
npm start
```
Serves at http://localhost:3001

### 2) Start home-app
```bash
cd home-app
npm install
npm start
```
Open http://localhost:3000 — you'll see the Navbar coming from the remote app.

## Build for production
Each app can be built independently:
```bash
npm run build
```

---

### What’s inside
- **Webpack 5** with **Module Federation**
- **React 18**
- **Babel** for JSX
- **HtmlWebpackPlugin**
- Clean, minimal configs with HMR in dev.

You can extend this by adding more microfrontends and wiring them through `remotes` / `exposes`.
