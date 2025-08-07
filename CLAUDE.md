# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is neoCortez's 3D Interactive Portfolio website project. The project is currently in its initial setup phase.

## Project Setup and Development

### Initial Setup Required

Since this is a new project, you'll need to initialize it with a web framework. Consider these options based on the "3D Interactive" requirement:

1. **For React/Three.js setup:**
   ```bash
   npx create-react-app . --template typescript
   npm install three @react-three/fiber @react-three/drei
   ```

2. **For Vite + Three.js setup:**
   ```bash
   npm create vite@latest . -- --template vanilla-ts
   npm install three @types/three
   ```

3. **For Next.js + Three.js setup:**
   ```bash
   npx create-next-app@latest . --typescript --tailwind --app
   npm install three @react-three/fiber @react-three/drei
   ```

### Common Development Commands

Once the project is set up with a framework:

- **Development server:** `npm run dev` or `npm start`
- **Build:** `npm run build`
- **Lint:** `npm run lint` (after ESLint is configured)
- **Type checking:** `npm run type-check` or `tsc --noEmit` (for TypeScript projects)
- **Preview production build:** `npm run preview` (for Vite) or `npm run start` (for Next.js production)

## Architecture Considerations

### 3D Interactive Portfolio Structure

When implementing the 3D interactive features, consider this architecture:

1. **Scene Management:** Create a main 3D scene component that handles the Three.js setup
2. **Navigation:** Implement camera controls for navigating through 3D space
3. **Content Sections:** Organize portfolio content as interactive 3D objects or scenes
4. **Performance:** Use lazy loading and LOD (Level of Detail) for 3D assets
5. **Responsive Design:** Ensure the 3D experience adapts to different screen sizes

### Recommended File Structure

```
/src
  /components
    /3d          - Three.js components and scenes
    /ui          - UI overlay components
  /assets
    /models      - 3D models (GLTF/GLB files)
    /textures    - Texture files for 3D objects
  /hooks         - Custom React hooks for 3D interactions
  /utils         - Helper functions for 3D math and animations
```

## Key Technologies to Consider

- **Three.js** or **React Three Fiber** for 3D graphics
- **GSAP** for animations
- **Tailwind CSS** for styling UI overlays
- **TypeScript** for type safety
- **Vite** or **Next.js** as the build tool/framework

## Development Guidelines

- Test 3D performance on various devices, especially mobile
- Implement fallbacks for devices that don't support WebGL
- Keep 3D asset file sizes optimized (use Draco compression for models)
- Consider implementing a loading screen for 3D assets
- Use environment maps for realistic lighting in 3D scenes