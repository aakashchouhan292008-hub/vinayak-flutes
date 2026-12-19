import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Component, Suspense, useEffect, useRef, useState } from 'react';
import type { ComponentRef, ErrorInfo, ReactNode } from 'react';
import type { BambooType } from '../../types/flute';
import {
  BansuriViewerModel,
  type CameraPreset,
  type HotspotId,
} from './BansuriViewerModel';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ViewerErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Fallback renders static image when WebGL fails
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function isWebGLAvailable(): boolean {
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

interface ViewerCanvasProps {
  bambooType: BambooType;
  fallbackImage: string;
  productName: string;
  activePreset: CameraPreset;
  resetSignal: number;
  reducedMotion: boolean;
  onHotspotChange: (hotspot: HotspotId) => void;
}

/**
 * Interactive 360-degree 3D Bansuri Canvas with zoom, damping,
 * perspective target syncing, and automatic static image fallback.
 */
export default function ViewerCanvas({
  bambooType,
  fallbackImage,
  productName,
  activePreset,
  resetSignal,
  reducedMotion,
  onHotspotChange,
}: ViewerCanvasProps) {
  const [webglReady, setWebglReady] = useState(true);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
  }, []);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.target.set(...activePreset.target);
      controlsRef.current.update();
    }
  }, [activePreset, resetSignal]);

  const fallbackView = (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold/25">
        <img
          src={fallbackImage}
          alt={productName}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
      </div>
    </div>
  );

  if (!webglReady) {
    return fallbackView;
  }

  return (
    <ViewerErrorBoundary fallback={fallbackView}>
      <div className="relative h-full w-full touch-none">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: activePreset.position, fov: 36, near: 0.1, far: 100 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <Suspense fallback={null}>
            <BansuriViewerModel
              bambooType={bambooType}
              activePreset={activePreset}
              resetSignal={resetSignal}
              reducedMotion={reducedMotion}
              onHotspotChange={onHotspotChange}
            />
          </Suspense>

          <OrbitControls
            ref={controlsRef}
            enableRotate
            enableZoom
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            minDistance={2.8}
            maxDistance={7.5}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={(4 * Math.PI) / 5}
            autoRotate={!reducedMotion}
            autoRotateSpeed={0.45}
          />
        </Canvas>
      </div>
    </ViewerErrorBoundary>
  );
}
