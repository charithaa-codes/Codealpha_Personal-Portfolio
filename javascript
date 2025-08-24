// Parallax effect on mouse move
document.addEventListener("mousemove", (e) => {
  const moveX = (e.clientX / window.innerWidth - 0.5) * 20;
  const moveY = (e.clientY / window.innerHeight - 0.5) * 20;
  document.body.style.backgroundPosition = `${50 + moveX}% ${50 + moveY}%`;
});
