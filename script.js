function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  // Random horizontal position
  heart.style.left = Math.random() * window.innerWidth + "px";

  // Random size
  let size = Math.random() * 20 + 10; // 10px to 30px
  heart.style.width = size + "px";
  heart.style.height = size + "px";

  // Random animation duration
  heart.style.animationDuration = Math.random() * 5 + 5 + "s";

  document.getElementById("hearts").appendChild(heart);

  // Remove after animation
  setTimeout(() => {
    heart.remove();
  }, parseFloat(heart.style.animationDuration) * 1000);
}

// Create a heart every 300ms
setInterval(createHeart, 300);
