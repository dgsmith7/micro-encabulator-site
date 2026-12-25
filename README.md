# Micro-Encabulator Interactive Experience

An immersive product demonstration that adapts across desktop, tablet, and mobile devices. Desktop and tablet use the interactive 3D model; phones use lightweight rendered images with orientation-specific pointer overlays.

## Features

### Desktop Experience

- Interactive 3D model with smooth camera animations
- Mouse wheel navigation between product features
- Dynamic SVG overlay lines connecting labels to model parts
- Precisely positioned information overlays
- High-performance WebGL rendering

### Mobile Experience

- Optimized image sequences for portrait and landscape
- Smooth crossfade transitions between views
- Touch-based navigation controls
- Responsive portrait and landscape layouts

Tablets use the interactive 3D model with responsive framing.

### Core Technical Features

- Synchronized fade transitions across all UI elements
- Dynamic positioning system for labels and overlays
- Orientation-specific pointer overlays for mobile images
- Smooth animation system for camera movements
- Optimized asset loading for various device types

## Architecture

### Key Components

- `App.jsx`: Core application logic and state management
- `MicroEncabulatorModel`: 3D model handling and animations
- `SnapshotDisplay`: Mobile image and crossfade management
- `SVGLines`: Dynamic overlay line system
- `ModelLabel`: Responsive label positioning system
- `TouchNavControls`: Touch device navigation

### Asset Organization

```
public/
├── snapshots/          # Mobile image sequences
│   ├── mobile-l/      # Mobile landscape views
│   ├── mobile-p/      # Mobile portrait views
│   ├── tablet-l/      # Tablet landscape views
│   └── tablet-p/      # Tablet portrait views
├── scene.gltf         # 3D model used on desktop and tablet
└── textures/          # Model textures
```

## Getting Started

```sh
git clone https://github.com/dgsmith7/micro-encabulator-site.git
cd micro-encabulator-site
```

### 2. Install Dependencies

Make sure you have [Node.js](https://nodejs.org/) installed (version 16 or higher recommended).

```sh
npm install
```

### 3. Run the Development Server

```sh
npm run dev
```

- By default, the app will be available at [http://localhost:5173](http://localhost:5173).

#### To Access from Another Device on Your Network

Start the server with:

```sh
npm run dev -- --host
```

Then, on another device on the same network, open a browser and go to:

```
http://YOUR_LOCAL_IP:5173
```

Replace `YOUR_LOCAL_IP` with your computer's local network IP address.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Third Party Content

The 3D model used in this project is licensed under CC-BY-4.0:

- Model: "SCIFI GENERATOR" by Cinnamine3D
- License: [Creative Commons Attribution 4.0 International](http://creativecommons.org/licenses/by/4.0/)
- Full attribution and license details can be found in [modelLicense.txt](modelLicense.txt)

# micro-encabulator-site on gut hub pages

https://<your-github-username>.github.io/micro-encabulator-site/
