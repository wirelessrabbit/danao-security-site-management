(() => {
  let canvas = document.getElementById('siteNetworkCanvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'siteNetworkCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
  }

  const context = canvas.getContext('2d', { alpha: true });
  if (!context) return;

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tridentPoints = [
    [0, -0.38], [0, 0], [0, 0.31], [0, 0.62],
    [-0.25, -0.15], [-0.25, -0.38],
    [0.25, -0.15], [0.25, -0.38]
  ];
  const tridentEdges = [
    [0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [1, 6], [6, 7]
  ];
  let constellations = [];
  let stars = [];
  let pointerX = 0;
  let pointerY = 0;
  let tiltX = 0;
  let tiltY = 0;
  let frameId = 0;
  let pixelRatio = 1;
  let lastFrameTime = null;

  function resizeNetwork() {
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    lastFrameTime = null;
    const width = Math.max(window.innerWidth, 1);
    const height = Math.max(window.innerHeight, 1);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const columns = Math.max(1, Math.round(width / 250));
    const rows = Math.max(1, Math.round(height / 250));
    const cellWidth = width / columns;
    const cellHeight = height / rows;
    const cellSize = Math.min(cellWidth, cellHeight);
    constellations = Array.from({ length: columns * rows }, (_, index) => ({
      x: (index % columns + 0.2 + Math.random() * 0.6) * cellWidth,
      y: (Math.floor(index / columns) + 0.2 + Math.random() * 0.6) * cellHeight,
      size: cellSize * (0.25 + Math.random() * 0.4),
      rotation: Math.random() * Math.PI * 2,
      depth: 0.4 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2
    }));
    const starCount = Math.max(20, Math.min(120, Math.round(width * height / 13000)));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 0.5 + Math.random() * 0.9,
      opacity: 0.25 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2
    }));
    drawNetwork(performance.now());
  }

  function drawNetwork(timestamp) {
    frameId = 0;
    if (document.hidden) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const moving = !motionPreference.matches;
    const elapsed = moving && lastFrameTime !== null
      ? Math.min((timestamp - lastFrameTime) / 1000, 0.1)
      : 0;
    lastFrameTime = moving ? timestamp : null;
    context.clearRect(0, 0, width, height);

    tiltX += ((moving ? pointerY : 0) - tiltX) * 0.04;
    tiltY += ((moving ? pointerX : 0) - tiltY) * 0.04;
    stars.forEach((star) => {
      star.x += elapsed * 5;
      if (star.x > width + star.size) star.x -= width + star.size * 2;
      const twinkle = moving ? 0.75 + 0.25 * Math.sin(timestamp / 1600 + star.phase) : 1;
      context.beginPath();
      context.fillStyle = `rgba(255, 224, 157, ${star.opacity * twinkle})`;
      context.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      context.fill();
    });

    constellations.forEach((constellation, constellationIndex) => {
      const margin = constellation.size + 12;
      constellation.x += elapsed * (2 + constellation.depth * 2);
      if (constellation.x > width + margin) constellation.x -= width + margin * 2;
      const cosine = Math.cos(constellation.rotation);
      const sine = Math.sin(constellation.rotation);
      const drift = moving ? Math.sin(timestamp / 6000 + constellation.phase) * 3 : 0;
      const points = tridentPoints.map(([x, y]) => ({
        x: constellation.x + (x * cosine - y * sine) * constellation.size + drift + tiltY * constellation.depth * 8,
        y: constellation.y + (x * sine + y * cosine) * constellation.size + drift + tiltX * constellation.depth * 8
      }));

      tridentEdges.forEach(([first, second], edgeIndex) => {
        const pointA = points[first];
        const pointB = points[second];
        context.beginPath();
        context.strokeStyle = 'rgba(211, 176, 103, 0.42)';
        context.lineWidth = 0.7;
        context.moveTo(pointA.x, pointA.y);
        context.lineTo(pointB.x, pointB.y);
        context.stroke();

        if (moving && (constellationIndex + edgeIndex) % 7 === 0) {
          const progress = (timestamp / 3000 + constellation.phase) % 1;
          context.beginPath();
          context.fillStyle = 'rgba(255, 232, 178, 0.8)';
          context.arc(
            pointA.x + (pointB.x - pointA.x) * progress,
            pointA.y + (pointB.y - pointA.y) * progress,
            1.1, 0, Math.PI * 2
          );
          context.fill();
        }
      });

      points.forEach((point) => {
        context.beginPath();
        context.fillStyle = 'rgba(255, 224, 157, 0.68)';
        context.arc(point.x, point.y, 1.3, 0, Math.PI * 2);
        context.fill();
      });
    });

    if (moving) frameId = window.requestAnimationFrame(drawNetwork);
  }

  function updateMotionPreference() {
    if (frameId) window.cancelAnimationFrame(frameId);
    lastFrameTime = null;
    drawNetwork(performance.now());
  }

  window.addEventListener('resize', resizeNetwork, { passive: true });
  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    pointerX = event.clientX / window.innerWidth * 2 - 1;
    pointerY = event.clientY / window.innerHeight * 2 - 1;
  }, { passive: true });
  document.addEventListener('pointerleave', () => {
    pointerX = 0;
    pointerY = 0;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrameTime = null;
    } else {
      drawNetwork(performance.now());
    }
  });
  if (motionPreference.addEventListener) {
    motionPreference.addEventListener('change', updateMotionPreference);
  } else {
    motionPreference.addListener(updateMotionPreference);
  }
  resizeNetwork();
})();
