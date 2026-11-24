import { useEffect, useRef } from 'react';

const LINK_DISTANCE = 140;
const MAX_NODES = 64;
const AREA_PER_NODE = 22000;

// Reads the two accent colors from the theme as "r, g, b" strings.
function readAccentColors() {
  const styles = getComputedStyle(document.documentElement);
  return ['--c-accent', '--c-accent-2'].map((name) =>
    styles.getPropertyValue(name).trim().split(/\s+/).join(', '),
  );
}

// Drifting nodes joined by lines when close, like a loose neural network.
// The loop stops while the tab is hidden or the canvas is off screen.
export default function NeuralCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    let colors = readAccentColors();
    let width = 0;
    let height = 0;
    let nodes = [];
    let frame = 0;
    let onScreen = true;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(MAX_NODES, Math.round((width * height) / AREA_PER_NODE));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: 1 + Math.random() * 1.4,
        color: i % 3 === 0 ? 1 : 0,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      context.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < LINK_DISTANCE) {
            const alpha = (1 - distance / LINK_DISTANCE) * 0.3;
            context.strokeStyle = `rgba(${colors[a.color]}, ${alpha})`;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }

      for (const node of nodes) {
        context.fillStyle = `rgba(${colors[node.color]}, 0.75)`;
        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const sync = () => {
      const shouldRun = onScreen && !document.hidden;
      if (shouldRun && !frame) frame = requestAnimationFrame(draw);
      if (!shouldRun) stop();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    intersectionObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      colors = readAccentColors();
    });
    themeObserver.observe(document.documentElement, { attributeFilter: ['data-theme'] });

    document.addEventListener('visibilitychange', sync);
    resize();
    sync();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-70 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
    />
  );
}
