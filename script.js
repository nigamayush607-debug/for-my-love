// Music start on first click
document.addEventListener("click", function () {
  const music = document.getElementById("bgMusic");
  if (music) {
    music.play();
  }
}, { once: true });
