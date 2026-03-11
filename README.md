# 3D Chiller Viewer

Interactive 3D visualization of an industrial chiller system built with **Three.js**.

This project demonstrates how a 3D model can be explored interactively in the browser and enriched with simulated sensor data using mouse interaction.

## Live Demo

https://3-d-chiller-viewer.vercel.app

## Features

* Interactive 3D visualization using Three.js
* Orbit camera controls (rotate / zoom)
* Hover interaction with components
* Tooltip showing simulated sensor data
* Responsive WebGL rendering

## Technologies

* Three.js
* WebGL
* JavaScript
* Vite

## Project Structure

```
3D-Chiller-Viewer
├ public
│ └ ChillerWater.gltf
├ index.html
├ main.js
├ package.json
└ README.md
```

## Installation

Clone the repository

```
git clone https://github.com/arezoohND/3D-Chiller-Viewer.git
```

Install dependencies

```
npm install
```

Run development server

```
npm run dev
```

Open in browser

```
http://localhost:5173
```

## Deployment

The project is deployed using **Vercel**.

Any push to the main branch automatically triggers a new deployment.

## Interaction

The application uses **Three.js Raycasting** to detect mouse interaction with the model.

When hovering over the equipment, the system:

1. Detects the intersection point
2. Determines the component region
3. Displays simulated sensor information in a tooltip

## Future Improvements

* Component-level mesh segmentation
* Real-time sensor data integration
* Click interaction for part inspection
* Digital twin style dashboard

## Author

Arezoo Hassannezhad
M.Sc. Media Informatics — Saarland University
