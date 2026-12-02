document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".horizontal-list li, .card");
  if (!cards.length) return;

  const STIFFNESS = 180;
  const DAMPING = 14;
  const DRAG_THRESHOLD = 20;

  cards.forEach((el) => {
    // Find the link inside the card if it exists
    const link = el.querySelector("a");
    const href = link ? link.getAttribute("href") : null;

    el.style.cursor = "grab";
    el.style.touchAction = "none";
    el.style.userSelect = "none";
    el.style.willChange = "transform";
    el.addEventListener("dragstart", (e) => e.preventDefault());

    let isDragging = false;
    let startX = 0, startY = 0;
    let posX = 0, posY = 0;
    let velX = 0, velY = 0;
    let downX = 0, downY = 0;
    let maxTravel = 0;
    let animId = null;

    const runSpring = () => {
      let dt = 0.016;

      const ax = -STIFFNESS * posX - DAMPING * velX;
      const ay = -STIFFNESS * posY - DAMPING * velY;

      velX += ax * dt;
      velY += ay * dt;
      posX += velX * dt;
      posY += velY * dt;

      if (Math.abs(posX) > 0.1 || Math.abs(posY) > 0.1 || Math.abs(velX) > 0.5 || Math.abs(velY) > 0.5) {
        const tilt = Math.max(-7, Math.min(7, posX * 0.035));
        el.style.transition = "none";
        el.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
        el.style.zIndex = "10";
        animId = requestAnimationFrame(runSpring);
      } else {
        posX = 0;
        posY = 0;
        velX = 0;
        velY = 0;
        el.style.transform = "";
        el.style.zIndex = "";
        el.style.transition = "";
        animId = null;
      }
    };

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      maxTravel = 0;
      downX = e.clientX;
      downY = e.clientY;
      startX = e.clientX - posX;
      startY = e.clientY - posY;
      velX = 0;
      velY = 0;
      if (animId) cancelAnimationFrame(animId);

      el.style.cursor = "grabbing";
      el.style.zIndex = "50";
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
      if (!isDragging) return;

      const travel = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (travel > maxTravel) maxTravel = travel;

      const nextX = e.clientX - startX;
      const nextY = e.clientY - startY;

      velX = (nextX - posX) * 20;
      velY = (nextY - posY) * 20;

      posX = nextX;
      posY = nextY;

      const tilt = Math.max(-7, Math.min(7, posX * 0.035));
      el.style.transition = "none";
      el.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      el.style.cursor = "grab";
      if (el.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
      }

      // If the user didn't drag past the 20px threshold, treat it as a click and navigate!
      if (maxTravel <= DRAG_THRESHOLD && href) {
        window.location.href = href;
      } else {
        animId = requestAnimationFrame(runSpring);
      }
    };

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  });
});