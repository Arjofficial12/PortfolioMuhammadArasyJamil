import React, { useEffect, useRef } from 'react';

const Globe3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.parentElement?.offsetWidth || 500;
    let height = canvas.height = canvas.parentElement?.offsetHeight || 500;
    
    const GLOBE_RADIUS = width * 0.35;
    const DOT_RADIUS = 1.5;
    const DOT_COUNT = 800;
    
    let rotation = 0;
    let rotationSpeed = 0.002;
    const dots: { lat: number; lon: number }[] = [];

    // Initialize dots using Fibonacci sphere algorithm for even distribution
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOT_COUNT; i++) {
        const y = 1 - (i / (DOT_COUNT - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const theta = phi * i;
        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;
        
        // Convert back to spherical for rotation ease
        const r = Math.sqrt(x*x + y*y + z*z);
        const lat = Math.asin(y/r);
        const lon = Math.atan2(z, x);
        dots.push({ lat, lon });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)'; // Globe dark fill
      ctx.beginPath();
      ctx.arc(width/2, height/2, GLOBE_RADIUS, 0, Math.PI * 2);
      ctx.fill();

      rotation += rotationSpeed;

      dots.forEach(dot => {
        let { lat, lon } = dot;
        
        // Rotate longitude
        lon += rotation;
        
        // Convert spherical to cartesian
        const r = GLOBE_RADIUS;
        const x = r * Math.cos(lat) * Math.cos(lon);
        const y = r * Math.sin(lat);
        const z = r * Math.cos(lat) * Math.sin(lon);

        // Project 3D to 2D
        // Simple orthographic projection with z-buffering logic for size/opacity
        const scale = (z + GLOBE_RADIUS * 2) / (GLOBE_RADIUS * 2); // Simple depth scale
        const alpha = Math.max(0.1, (z + GLOBE_RADIUS) / (GLOBE_RADIUS * 2)); // Fades back dots
        
        if (z > -GLOBE_RADIUS / 1.5) { // Cull back faces slightly
            const screenX = width / 2 + x;
            const screenY = height / 2 + y;

            ctx.beginPath();
            ctx.arc(screenX, screenY, DOT_RADIUS * scale, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(59, 130, 246, ${alpha})`; // Blue dots
            ctx.fill();
        }
      });
      
      // Draw a "ring" orbit
      ctx.beginPath();
      ctx.ellipse(width/2, height/2, GLOBE_RADIUS * 1.4, GLOBE_RADIUS * 0.4, rotation * 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.stroke();

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
        if (!canvas.parentElement) return;
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};

export default Globe3D;