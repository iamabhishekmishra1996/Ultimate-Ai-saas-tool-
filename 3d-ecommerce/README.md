# 3D E-commerce Web Application

A highly interactive, immersive 3D fashion e-commerce website inspired by luxury streetwear brands, featuring Next.js, React Three Fiber, Framer Motion, and Stripe.

## Architecture

The application is built on a modern full-stack architecture tailored for high performance and visual fidelity:
- **Frontend Framework:** Next.js (App Router) to handle routing, SSR/SSG, and SEO.
- **3D Rendering Engine:** React Three Fiber (R3F) and Three.js process WebGL context, wrapped inside standard React components for declarative UI/3D integration. `@react-three/drei` is used for 3D helpers and abstractions.
- **Styling:** Tailwind CSS ensures rapid, consistent styling with minimal bundle size.
- **Animations:** Framer Motion drives page transitions, UI interactions, and state animations, while GSAP manages complex scroll-based and timeline animations, complementing the 3D scene.
- **Backend/Services:** Firebase/Supabase (placeholder config) for auth and database operations, and Stripe API for payment processing.

### Component Structure
- `CanvasScene`: The top-level 3D wrapper that mounts the WebGL context.
- `ProductModel`: Loads and renders `.gltf`/`.glb` files, allowing material updates (colors/textures) dynamically.
- Interactive UI components overlay the canvas, synchronizing their state (e.g., color selection, size selection) via React Context or Zustand, reflecting immediately in the 3D space.

## Folder Structure

```
3d-ecommerce/
├── public/                 # Static assets (fonts, images, 3D models)
│   └── models/             # .glb/.gltf 3D assets
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── page.tsx        # Homepage (3D scene + hero)
│   │   ├── product/
│   │   │   └── [id]/       # Dynamic product pages
│   │   │       └── page.tsx
│   │   ├── layout.tsx      # Global layout
│   │   └── globals.css     # Global styles (Tailwind)
│   ├── components/         # Reusable UI & 3D Components
│   │   ├── CanvasScene.tsx # R3F Canvas wrapper
│   │   ├── ProductModel.tsx# 3D Model component
│   │   ├── Navbar.tsx      # Navigation header
│   │   └── CartSidebar.tsx # Framer Motion animated cart
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions & configs (Firebase, Stripe)
│   └── store/              # Global state management (if needed)
```

## Setup & Run Instructions

1. **Clone & Install Dependencies**
   ```bash
   cd 3d-ecommerce
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   # Add other relevant keys here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

## Optimization Tips

- **3D Asset Optimization:**
  - Compress `.gltf`/`.glb` files using tools like glTF-Pipeline or Draco compression to reduce file size drastically.
  - Optimize textures (e.g., use `.webp` or lower resolution maps for diffuse/normal maps if extreme close-ups aren't needed).
- **Performance:**
  - Implement **Lazy Loading** for 3D components using `React.lazy` or Next.js `dynamic` imports so the initial page load isn't blocked by heavy WebGL scripts.
  - Keep polycount low on models (under 50k triangles per item if possible).
  - Use `drei`'s `BakeShadows` or `SoftShadows` carefully. Pre-bake lighting into textures when dynamic lighting isn't strictly necessary.
  - Limit the device pixel ratio to `Math.min(2, window.devicePixelRatio)` to save rendering overhead on high-DPI screens.
- **Mobile Fallback:**
  - Consider rendering standard high-quality 2D images (or lightweight 3D models) on low-power mobile devices. Use R3F's `useThree` and `PerformanceMonitor` to scale down graphics quality based on the user's hardware.
- **Code Splitting:** Next.js handles route-level splitting out of the box. Ensure heavy libraries like GSAP are only imported where necessary.
