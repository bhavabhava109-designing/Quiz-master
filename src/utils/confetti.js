// High-performance canvas-based confetti explosion.
// Self-contained particle physics model with micro-rotations and decay.

export const launchConfetti = (canvasEl) => {
  if (!canvasEl) return;

  const ctx = canvasEl.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  let animationId = null;

  // Resize canvas to match screen
  const resize = () => {
    canvasEl.width = canvasEl.parentElement.clientWidth * dpr;
    canvasEl.height = canvasEl.parentElement.clientHeight * dpr;
    ctx.scale(dpr, dpr);
  };
  resize();

  const colors = [
    '#6366f1', // Indigo
    '#06b6d4', // Cyan
    '#ec4899', // Pink
    '#10b981', // Emerald
    '#f59e0b', // Amber
    '#8b5cf6'  // Purple
  ];

  const particles = [];
  const particleCount = 120;

  // Create particles
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: canvasEl.parentElement.clientWidth / 2,
      y: canvasEl.parentElement.clientHeight + 20, // Start just off bottom center
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 14 - 8, // Shoot upwards
      r: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      opacity: 1,
      decay: Math.random() * 0.015 + 0.008,
      gravity: 0.22,
      friction: 0.98
    });
  }

  const render = () => {
    ctx.clearRect(0, 0, canvasEl.width / dpr, canvasEl.height / dpr);

    let activeParticles = 0;

    particles.forEach((p) => {
      if (p.opacity <= 0) return;

      activeParticles++;

      // Physics
      p.vx *= p.friction;
      p.vy += p.gravity;
      p.vy *= p.friction;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.opacity -= p.decay;

      // Draw
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;

      // Draw a sleek rectangle/diamond particle
      ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      ctx.restore();
    });

    if (activeParticles > 0) {
      animationId = requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, canvasEl.width / dpr, canvasEl.height / dpr);
    }
  };

  render();

  return () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
    }
  };
};
