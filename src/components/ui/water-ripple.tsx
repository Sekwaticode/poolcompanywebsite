import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";
import {
  simulationVertexShader,
  simulationFragmentShader,
  renderVertexShader,
  renderFragmentShader,
} from "@/lib/shaders";

type WaterRippleProps = {
  /** Large word painted into the water near the bottom of the screen. */
  text: string;
  backgroundColor?: string;
  textColor?: string;
  fontFamily?: string;
  className?: string;
};

/**
 * WebGL water simulation that fills its positioned parent. The pointer drags
 * ripples through a texture containing a solid background and a giant word.
 * Pointer events are read from `window` (relative to the container), so
 * content layered on top doesn't block the effect. Rendering pauses while the
 * container is scrolled out of view.
 */
export function WaterRipple({
  text,
  backgroundColor = "#0077BE",
  textColor = "#ffffff",
  fontFamily = `"Urbanist", "Poppins", "Helvetica Neue", Arial, sans-serif`,
  className,
}: WaterRippleProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    const scene = new THREE.Scene();
    const simScene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // No WebGL2 available: fall back to the plain background colour.
      container.style.backgroundColor = backgroundColor;
      return;
    }
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2();
    let frame = 0;
    let width = container.clientWidth * dpr;
    let height = container.clientHeight * dpr;

    // Many mobile GPUs (notably iOS Safari) can't render to or linearly filter
    // 32-bit float textures; the simulation then yields NaN/Inf and the canvas
    // turns solid white. Use full floats only when fully supported, otherwise
    // half floats (filterable in core WebGL2).
    const ext = renderer.extensions;
    const fullFloat = ext.has("EXT_color_buffer_float") && ext.has("OES_texture_float_linear");
    const rtOptions: THREE.RenderTargetOptions = {
      format: THREE.RGBAFormat,
      type: fullFloat ? THREE.FloatType : THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      stencilBuffer: false,
      depthBuffer: false,
    };
    let rtA = new THREE.WebGLRenderTarget(width, height, rtOptions);
    let rtB = new THREE.WebGLRenderTarget(width, height, rtOptions);

    const simMaterial = new THREE.ShaderMaterial({
      uniforms: {
        textureA: { value: null },
        mouse: { value: mouse },
        resolution: { value: new THREE.Vector2(width, height) },
        time: { value: 0 },
        frame: { value: 0 },
      },
      vertexShader: simulationVertexShader,
      fragmentShader: simulationFragmentShader,
    });

    const renderMaterial = new THREE.ShaderMaterial({
      uniforms: { textureA: { value: null }, textureB: { value: null } },
      vertexShader: renderVertexShader,
      fragmentShader: renderFragmentShader,
      transparent: true,
    });

    const plane = new THREE.PlaneGeometry(2, 2);
    simScene.add(new THREE.Mesh(plane, simMaterial));
    scene.add(new THREE.Mesh(plane, renderMaterial));

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const textTexture = new THREE.CanvasTexture(canvas);
    textTexture.minFilter = THREE.LinearFilter;
    textTexture.magFilter = THREE.LinearFilter;

    const drawText = () => {
      canvas.width = width;
      canvas.height = height;
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      // Size the word to ~92% of the width, then sink it into the bottom edge
      // so it is partly cropped, like lettering on the pool floor.
      let fontSize = 400 * dpr;
      ctx.font = `800 ${fontSize}px ${fontFamily}`;
      fontSize = Math.floor((fontSize * width * 0.92) / ctx.measureText(text).width);
      ctx.font = `800 ${fontSize}px ${fontFamily}`;

      const ascent = ctx.measureText(text).actualBoundingBoxAscent;
      const top = Math.max(height * 0.76, height - ascent * 0.8);
      ctx.fillStyle = textColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(text, width / 2, top + ascent);
      textTexture.needsUpdate = true;
    };

    drawText();
    // Redraw once the web font is ready, otherwise the canvas uses a fallback.
    document.fonts.load(`800 100px ${fontFamily}`).then(drawText).catch(() => {});

    const onResize = () => {
      width = container.clientWidth * dpr;
      height = container.clientHeight * dpr;
      renderer.setSize(container.clientWidth, container.clientHeight);
      rtA.setSize(width, height);
      rtB.setSize(width, height);
      simMaterial.uniforms.resolution.value.set(width, height);
      drawText();
    };

    const setPointer = (x: number, y: number) => {
      const rect = container.getBoundingClientRect();
      const localX = x - rect.left;
      const localY = y - rect.top;
      if (localX < 0 || localY < 0 || localX > rect.width || localY > rect.height) {
        mouse.set(0, 0);
        return;
      }
      mouse.set(localX * dpr, (rect.height - localY) * dpr);
    };
    const onPointerMove = (e: PointerEvent) => setPointer(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => setPointer(e.touches[0].clientX, e.touches[0].clientY);
    const clearPointer = () => mouse.set(0, 0);

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", clearPointer);
    document.documentElement.addEventListener("mouseleave", clearPointer);

    // Skip GPU work while the hero is scrolled off screen.
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible) return;

      simMaterial.uniforms.frame.value = frame++;
      simMaterial.uniforms.time.value = performance.now() / 1000;

      simMaterial.uniforms.textureA.value = rtA.texture;
      renderer.setRenderTarget(rtB);
      renderer.render(simScene, camera);

      renderMaterial.uniforms.textureA.value = rtB.texture;
      renderMaterial.uniforms.textureB.value = textTexture;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);

      [rtA, rtB] = [rtB, rtA];
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", clearPointer);
      document.documentElement.removeEventListener("mouseleave", clearPointer);
      rtA.dispose();
      rtB.dispose();
      plane.dispose();
      simMaterial.dispose();
      renderMaterial.dispose();
      textTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [text, backgroundColor, textColor, fontFamily]);

  return <div ref={containerRef} className={cn("absolute inset-0 z-0 overflow-hidden", className)} aria-hidden />;
}
