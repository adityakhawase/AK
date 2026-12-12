"use client";

import { useEffect, useRef, useState } from "react";
import { createRenderer } from "./renderer";

/**
 * Standalone host for the optimized black-hole renderer.
 * (Integrated into the app from the pulled vgpu example; WebGPU lifecycle
 * and resource cleanup are preserved in renderer.ts.)
 */
export function Example() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = createRenderer({ canvas });
    void renderer.ready
      .then(() => {
        if (!cancelled) setIsReady(true);
      })
      .catch((err: unknown) => {
        // The renderer already disposed itself on failure; surface the error
        // so the host app can show a fallback instead of a blank canvas.
        if (cancelled) return;
        const message =
          err instanceof Error ? err.message : "Failed to initialize WebGPU renderer.";
        setError(message);
      });

    return () => {
      cancelled = true;
      renderer.dispose();
    };
  }, []);

  if (error) {
    return (
      <div className="fallback" role="alert" style={{ position: "absolute", inset: 0 }}>
        <div className="fallback-card">
          <p className="fallback-kicker">WebGPU unavailable</p>
          <h1 className="fallback-title">Optimized Black Hole</h1>
          <p className="fallback-body">
            This demo needs a browser with WebGPU enabled. The renderer could not start:{" "}
            <code>{error}</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-black" style={{ position: "absolute", inset: 0 }}>
      <canvas
        ref={canvasRef}
        className={`block h-full w-full touch-none transition-opacity duration-500 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          touchAction: "none",
          opacity: isReady ? 1 : 0,
          transition: "opacity 500ms ease",
        }}
      />
    </div>
  );
}

export default Example;
