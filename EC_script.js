/* CSW 38 Final - Part 1, Extra Credit JavaScript
   Feature 1: live local digital clock in the upper-right corner.
   Feature 2: continuously bouncing 2rem green ball in the lower viewport half.
*/
(() => {
  "use strict";

  const clock = document.getElementById("digital-clock");
  if (clock) {
    const timeFormatter = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit"
    });

    const updateClock = () => {
      const now = new Date();
      clock.textContent = timeFormatter.format(now);
      clock.dateTime = now.toISOString();
    };

    updateClock();
    window.setInterval(updateClock, 1000);
  }

  const ball = document.querySelector(".bouncing-ball");
  if (!ball) return;

  const EDGE = 4;
  const getBallSize = () => ball.getBoundingClientRect().width || 32;
  let x = EDGE;
  let y = Math.max(window.innerHeight * 0.62, EDGE);
  let vx = 210;
  let vy = 175;
  let lastFrame = 0;

  const bounds = () => {
    const size = getBallSize();
    const maxX = Math.max(EDGE, window.innerWidth - size - EDGE);
    const maxY = Math.max(EDGE, window.innerHeight - size - EDGE);
    // Keep the ball in the lower half whenever the viewport is tall enough.
    const lowerHalfTop = Math.min(window.innerHeight * 0.5, maxY);
    return { maxX, maxY, minY: Math.max(EDGE, lowerHalfTop) };
  };

  const keepInsideBounds = () => {
    const { maxX, maxY, minY } = bounds();
    x = Math.min(Math.max(x, EDGE), maxX);
    y = Math.min(Math.max(y, minY), maxY);
    ball.style.left = `${x}px`;
    ball.style.top = `${y}px`;
  };

  const animate = (timestamp) => {
    if (!lastFrame) lastFrame = timestamp;
    // Cap frame time to prevent a large jump when returning to an inactive tab.
    const elapsed = Math.min((timestamp - lastFrame) / 1000, 0.05);
    lastFrame = timestamp;

    const { maxX, maxY, minY } = bounds();
    x += vx * elapsed;
    y += vy * elapsed;

    if (x <= EDGE) {
      x = EDGE;
      vx = Math.abs(vx);
    } else if (x >= maxX) {
      x = maxX;
      vx = -Math.abs(vx);
    }

    if (y <= minY) {
      y = minY;
      vy = Math.abs(vy);
    } else if (y >= maxY) {
      y = maxY;
      vy = -Math.abs(vy);
    }

    ball.style.left = `${x}px`;
    ball.style.top = `${y}px`;
    window.requestAnimationFrame(animate);
  };

  window.addEventListener("resize", keepInsideBounds, { passive: true });
  keepInsideBounds();
  window.requestAnimationFrame(animate);
})();
