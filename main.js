import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* ---------------- Scene Setup ---------------- */
/* Create main Three.js scene and set background color */

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e1e1e);

/* ---------------- Camera ---------------- */
/* Perspective camera used to view the 3D model */

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

camera.position.set(12, 4, 0);

/* ---------------- Renderer ---------------- */
/* WebGL renderer responsible for drawing the scene */

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

document.body.appendChild(renderer.domElement);

/* ---------------- Orbit Controls ---------------- */
/* Allows the user to rotate, zoom, and move around the model */

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);
controls.minDistance = 40;
controls.maxDistance = 50;

controls.update();

/* ---------------- Lighting ---------------- */
/* Basic lighting for the scene */

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambientLight);

/* ---------------- Tooltip UI ---------------- */
/* HTML element used to display sensor information */

const tooltip = document.createElement("div");

tooltip.style.position = "absolute";
tooltip.style.background = "rgba(0,0,0,0.8)";
tooltip.style.color = "white";
tooltip.style.padding = "6px 10px";
tooltip.style.borderRadius = "6px";
tooltip.style.fontFamily = "Arial";
tooltip.style.pointerEvents = "none";
tooltip.style.display = "none";

document.body.appendChild(tooltip);

/* ---------------- Raycaster ---------------- */
/* Used to detect mouse interaction with the 3D model */

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let hoveredObject = null;
let model;

/* ---------------- Fake Sensor Data ---------------- */
/* Simulated sensor values for demo purposes */

const sensorData = {
  pipe: {
    pressure: "4.7 bar",
    temperature: "23 °C",
  },

  pump: {
    pressure: "3.9 bar",
    temperature: "24 °C",
  },

  fan: {
    speed: "1450 RPM",
  },
};

/* ---------------- Component Detection ---------------- */
/* Detect which part of the chiller the mouse is over
   based on the position of the raycast hit */

function detectComponent(point) {
  if (point.y > 1.5) return "pipe";
  if (point.y < 0.5) return "pump";

  return "fan";
}

/* ---------------- GLTF Loader ---------------- */
/* Load the 3D chiller model */

const loader = new GLTFLoader();

loader.load(
  "/ChillerWater.gltf",

  (gltf) => {
    model = gltf.scene;

    model.scale.set(2, 2, 2);
    model.rotation.x = -Math.PI / 2;

    model.traverse((child) => {
      if (child.isMesh) {
        child.material.color.set(0x1f4e79);
        child.material.metalness = 0.3;
        child.material.roughness = 0.6;
      }
    });

    scene.add(model);
  },

  undefined,

  (error) => {
    console.error("Model load error:", error);
  },
);

/* ---------------- Mouse Movement ---------------- */
/* Track mouse position for raycasting */

window.addEventListener("mousemove", (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  tooltip.style.left = event.clientX + 12 + "px";
  tooltip.style.top = event.clientY + 12 + "px";
});

/* ---------------- Window Resize ---------------- */
/* Adjust camera and renderer when screen size changes */

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ---------------- Animation Loop ---------------- */
/* Main render loop */

function animate() {
  requestAnimationFrame(animate);

  raycaster.setFromCamera(mouse, camera);

  if (model) {
    const intersects = raycaster.intersectObjects(model.children, true);

    if (intersects.length > 0) {
      const hit = intersects[0];
      const object = hit.object;

      if (hoveredObject !== object) {
        if (hoveredObject) {
          hoveredObject.material.emissive.set(0x000000);
        }

        hoveredObject = object;
        hoveredObject.material.emissive.set(0x333333);
      }

      tooltip.style.display = "block";

      const component = detectComponent(hit.point);
      const data = sensorData[component];

      tooltip.innerHTML = `
        <b>${component.toUpperCase()}</b><br>
        Pressure: ${data.pressure || "-"}<br>
        Temperature: ${data.temperature || "-"}<br>
        Speed: ${data.speed || "-"}
      `;
    } else {
      if (hoveredObject) {
        hoveredObject.material.emissive.set(0x000000);
      }

      hoveredObject = null;
      tooltip.style.display = "none";
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

animate();
