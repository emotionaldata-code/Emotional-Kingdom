# 👑 Emotional Kingdom

A lightweight, custom-built 3D game engine using **TypeScript** and **Canvas 2D**. This project demonstrates core 3D principles like perspective projection, local rotation, and view-space transformations from scratch.

## 🚀 Features

-   **Custom 3D Engine**: Built without external heavy libraries (no Three.js).
-   **Perspective Projection**: Accurate 3D-to-2D mapping with safety clipping and FoV scaling.
-   **Modular Input System**: Polled input handling for smooth, continuous movement.
-   **Advanced Rotations**: 
    -   **Local Rotation**: Objects spin around their own geometric centroids.
    -   **View Rotation**: Entire scene transforms around a shared center to simulate camera movement.
-   **Modern Tech Stack**: Powered by Vite for blazing fast development.

## 🕹️ Controls

| Interaction | Action |
| :--- | :--- |
| **W / S** | Move Forward / Backward |
| **A / D** | Move Left / Right |
| **Mouse Drag** | Rotate View (Orbit Camera) |

## 🏗️ Project Structure

```text
├── Core/
│   └── InputHandler.ts     # Centralized keyboard & mouse state
├── Entity/
│   ├── 2d/
│   │   └── GameVector2D.ts # 2D math primitives
│   └── 3d/
│       ├── GameVector3D.ts # 3D math & rotation logic
│       └── GameCube3D.ts   # 3D object rendering & projection
├── main.ts                 # Game loop & scene orchestration
└── index.html              # Canvas entry point
```

## 🛠️ Technical Highlights

### 3D Projection
The engine uses a standard perspective divide:
```typescript
const z = Math.max(vertex.z, 0.1); // Safety clamp
const projectedX = vertex.x / z;
const projectedY = vertex.y / z;
```
This is then scaled to the window's resolution to maintain aspect ratio and prevent distortion.

### Centroid-Based Rotation
Unlike simple rotation formulas that drift, this engine calculates the **geometric centroid** of objects on every rotation frame to ensure a stable pivot point.

---

## 🚦 Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run development server**:
    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```
---

<img width="881" height="782" alt="example" src="https://github.com/user-attachments/assets/3439871e-25ab-4d53-91be-cd7ef082c8ec" />

*Created with Passion for 3D Math.*
