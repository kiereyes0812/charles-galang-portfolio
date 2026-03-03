'use client';

import { useEffect, useRef } from 'react';

export default function StarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animFrameId;

    // Star layers for parallax
    const layers = [
      { count: 300, speed: 0.02, size: [0.5, 1.2], opacity: [0.3, 0.8] },
      { count: 150, speed: 0.05, size: [1, 2], opacity: [0.5, 1] },
      { count: 60,  speed: 0.1,  size: [1.5, 3], opacity: [0.6, 1] },
    ];

    const starGroups = layers.map(layer => {
      return Array.from({ length: layer.count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: layer.size[0] + Math.random() * (layer.size[1] - layer.size[0]),
        opacity: layer.opacity[0] + Math.random() * (layer.opacity[1] - layer.opacity[0]),
        twinkleSpeed: 0.005 + Math.random() * 0.02,
        twinkleOffset: Math.random() * Math.PI * 2,
        speed: layer.speed,
        color: getStarColor(),
      }));
    });

    function getStarColor() {
      const colors = [
        '#e8f4ff',
        '#c8d8ff',
        '#b8aaff',
        '#4dc3ff',
        '#c84dff',
        '#6efff8',
        '#ffffff',
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    }

    // Shooting stars
    const shootingStars = [];
    function createShootingStar() {
      shootingStars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.5,
        len: 80 + Math.random() * 150,
        speed: 8 + Math.random() * 12,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        opacity: 1,
        life: 0,
        maxLife: 60 + Math.random() * 40,
      });
    }

    // Nebula clouds
    function drawNebula() {
      // Blue nebula
      const grad1 = ctx.createRadialGradient(width * 0.8, height * 0.2, 0, width * 0.8, height * 0.2, 300);
      grad1.addColorStop(0, 'rgba(13, 27, 75, 0.4)');
      grad1.addColorStop(1, 'rgba(13, 27, 75, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // Violet nebula
      const grad2 = ctx.createRadialGradient(width * 0.1, height * 0.7, 0, width * 0.1, height * 0.7, 350);
      grad2.addColorStop(0, 'rgba(61, 14, 110, 0.35)');
      grad2.addColorStop(1, 'rgba(61, 14, 110, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Central glow
      const grad3 = ctx.createRadialGradient(width * 0.5, height * 0.4, 0, width * 0.5, height * 0.4, 250);
      grad3.addColorStop(0, 'rgba(26, 111, 255, 0.08)');
      grad3.addColorStop(1, 'rgba(26, 111, 255, 0)');
      ctx.fillStyle = grad3;
      ctx.fillRect(0, 0, width, height);
    }

    let time = 0;
    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Deep space background
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, '#030308');
      bg.addColorStop(0.4, '#080818');
      bg.addColorStop(0.7, '#0a0520');
      bg.addColorStop(1, '#030308');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      drawNebula();

      // Draw stars
      starGroups.forEach(group => {
        group.forEach(star => {
          const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3;
          const currentOpacity = Math.max(0, star.opacity + twinkle);

          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          ctx.fillStyle = star.color;
          ctx.globalAlpha = currentOpacity;
          ctx.fill();

          // Star glow for larger stars
          if (star.size > 1.8) {
            const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 4);
            glow.addColorStop(0, star.color);
            glow.addColorStop(1, 'transparent');
            ctx.globalAlpha = currentOpacity * 0.3;
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size * 4, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });
      ctx.globalAlpha = 1;

      // Shooting stars
      if (Math.random() < 0.008) createShootingStar();

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.life++;
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity = 1 - s.life / s.maxLife;

        if (s.opacity <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }

        const tailX = s.x - Math.cos(s.angle) * s.len;
        const tailY = s.y - Math.sin(s.angle) * s.len;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, `rgba(255, 255, 255, 0)`);
        grad.addColorStop(0.5, `rgba(200, 160, 255, ${s.opacity * 0.5})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${s.opacity})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = s.opacity;
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.globalAlpha = s.opacity;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      time++;
      animFrameId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="star-canvas"
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
