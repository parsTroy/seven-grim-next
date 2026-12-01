'use client';

import { useEffect, useRef } from 'react';

type Flake = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
};

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !scene || !context) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let animationFrame = 0;
    let previousTime = 0;
    let inView = true;

    const draw = (delta: number) => {
      context.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.phase += delta * 0.7;
        flake.y += flake.speed * delta;
        flake.x += (flake.drift + Math.sin(flake.phase) * 2.2) * delta;

        if (flake.y > height + 3) {
          flake.y = -3;
          flake.x = Math.random() * width;
        }
        if (flake.x < -3) flake.x = width + 3;
        if (flake.x > width + 3) flake.x = -3;

        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(236, 242, 242, ${flake.opacity})`;
        context.fill();
      }
    };

    const canAnimate = () =>
      !motionPreference.matches &&
      document.visibilityState === 'visible' &&
      inView;

    const tick = (time: number) => {
      animationFrame = 0;
      if (!canAnimate()) return;

      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;
      draw(delta);
      animationFrame = window.requestAnimationFrame(tick);
    };

    const updateAnimation = () => {
      if (canAnimate()) {
        if (!animationFrame) animationFrame = window.requestAnimationFrame(tick);
      } else {
        if (animationFrame) window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        previousTime = 0;
        if (motionPreference.matches) draw(0);
      }
    };

    const resize = () => {
      const bounds = scene.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = width < 600 ? 20 : 38;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.45 + Math.random() * 0.8,
        speed: 7 + Math.random() * 12,
        drift: -2 + Math.random() * 4,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.14 + Math.random() * 0.22,
      }));

      if (motionPreference.matches) draw(0);
      updateAnimation();
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateAnimation();
    });
    const resizeObserver = new ResizeObserver(resize);

    visibilityObserver.observe(scene);
    resizeObserver.observe(scene);
    document.addEventListener('visibilitychange', updateAnimation);
    motionPreference.addEventListener('change', updateAnimation);
    resize();

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', updateAnimation);
      motionPreference.removeEventListener('change', updateAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-snow" aria-hidden="true" />;
}
