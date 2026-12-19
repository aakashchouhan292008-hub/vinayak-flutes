import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Component, Suspense, useEffect, useState } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { HeroBansuriModel } from './HeroBansuriModel';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Fallback UI handles WebGL context errors gracefully
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

function HeroWebGLFallback() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-full w-full items-center justify-center p-4"
    >
      <div className="relative aspect-[16/10] w-full max-w-xl overflow-hidden rounded-2xl border border-gold/25 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
        <img
          src="/images/hero-bansuri.jpg"
          alt="Handcrafted Assam bamboo Bansuri flute"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-charcoal/55 via-transparent to-gold/10" />
      </div>
    </motion.div>
  );
}

/**
 * Dedicated Hero 3D Canvas with WebGL capability detection, error boundary,
 * responsive camera framing, and studio shadow support.
 */
export function HeroCanvas() {
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
  }, []);

  if (!webglReady) {
    return <HeroWebGLFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<HeroWebGLFallback />}>
      <div className="relative h-full w-full">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.2, 5.4], fov: 36, near: 0.1, far: 100 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <Suspense fallback={null}>
            <HeroBansuriModel />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

export default HeroCanvas;
