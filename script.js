const button = document.getElementById('colorBtn');
const colors = ["darkred", "blue", "purple", "yellow", "teal"];

button.addEventListener('click', function() {
   const randomColor = colors[Math.floor(Math.random() * colors.length)];
   button.style.backgroundColor = randomColor;
});