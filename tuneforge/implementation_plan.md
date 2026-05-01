# 3D Car Customizer Implementation Plan

This document outlines the plan for implementing the 3D Car Customizer in TuneForge, utilizing React Three Fiber and Redux Toolkit as requested.

## User Review Required

> [!IMPORTANT]
> Please review this plan. This is a significant feature addition that will replace the 2D SVG preview in the Tuning Studio with a fully interactive 3D scene.

## Open Questions

> [!WARNING]
> **3D Assets Availability**
> Do we currently have the `.glb` model files for the car and the three wheels (`wheel1.glb`, `wheel2.glb`, `wheel3.glb`) available to place in the `/public/models/` directory?
> 
> *If not, I will use basic placeholder 3D shapes (e.g., stylized blocks and cylinders) to build and verify the logic. You can easily swap these out with the real GLB files later.*

## Proposed Changes

### 1. Dependencies
- Install `three`, `@react-three/fiber`, `@react-three/drei` for the 3D rendering.
- Install `@reduxjs/toolkit`, `react-redux` for global state management.

---

### 2. Redux State Management
#### [NEW] `d:\CAR\tuneforge\src\store\configuratorSlice.js`
- Create a slice containing state for `selectedWheel` (default: 'wheel1'), `selectedColor` (default: '#00D4FF'), and `selectedMaterial` (default: 'gloss').
- Define reducers to update these values.

#### [NEW] `d:\CAR\tuneforge\src\store\index.js`
- Configure the Redux store with the `configuratorSlice`.

#### [MODIFY] `d:\CAR\tuneforge\src\App.jsx`
- Wrap the application with the Redux `<Provider store={store}>` to make the state globally available.

---

### 3. 3D Scene Components
#### [NEW] `d:\CAR\tuneforge\src\components\3d\CarModel.jsx`
- Use `useGLTF` to load the main car body and window meshes.
- Apply dynamic materials to the body mesh using `useMemo`. The material properties (metalness, roughness) will switch based on the Redux `selectedMaterial` state (matte, gloss, metallic), and the color will bind to `selectedColor`.
- Structure the node hierarchy to allow attachment of dynamic wheels.

#### [NEW] `d:\CAR\tuneforge\src\components\3d\WheelModel.jsx`
- A component that dynamically loads the wheel GLB based on the Redux `selectedWheel` state.
- Instances of this component will be positioned at the four wheel wells (`Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`).

#### [NEW] `d:\CAR\tuneforge\src\components\3d\StudioScene.jsx`
- Setup the `@react-three/fiber` `<Canvas>`.
- Add `@react-three/drei` `<Environment preset="studio" />` for HDRI lighting and realistic reflections.
- Implement camera switching logic (Front, Side, Rear) using `useFrame` or `OrbitControls`.
- Use `<Suspense>` to show a loading state while models are being fetched.

---

### 4. UI Controls
#### [NEW] `d:\CAR\tuneforge\src\components\PaintSelector.jsx`
- Render color swatches (e.g., Ice Cyan Matte, Jet Black Gloss, Pearl White Metallic).
- Render toggle buttons for material finish (Matte, Gloss, Metallic).
- Dispatch actions to Redux on selection.

#### [NEW] `d:\CAR\tuneforge\src\components\WheelSelector.jsx`
- Render options to select wheel designs.
- Dispatch actions to Redux on selection.

#### [NEW] `d:\CAR\tuneforge\src\components\CameraControlsPanel.jsx`
- Buttons to trigger camera transitions (Front, Side, Rear).

---

### 5. Integration
#### [MODIFY] `d:\CAR\tuneforge\src\pages\TuningStudio.jsx`
- Replace the existing SVG car preview with the new `StudioScene` component.
- Integrate the `PaintSelector`, `WheelSelector`, and `CameraControlsPanel` into the sidebars.

## Verification Plan

### Automated Tests
- Build verification via `npm run build` to ensure new dependencies and components compile successfully.

### Manual Verification
- Start the Vite development server.
- Navigate to the Tuning Studio.
- Verify the 3D model loads and displays correctly.
- Click a paint color/material and observe the instant material update on the 3D car body.
- Select a new wheel design and verify all four wheels swap dynamically without reloading the car body.
- Test the camera view buttons to ensure smooth transitions between front, side, and rear angles.
