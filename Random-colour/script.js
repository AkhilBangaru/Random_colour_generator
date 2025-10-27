const boxes = [
  document.getElementById('color1'),
  document.getElementById('color2'),
  document.getElementById('color3'),
  document.getElementById('color4'),
  document.getElementById('color5')
];

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for(let i=0;i<6;i++){
    color += letters[Math.floor(Math.random()*16)];
  }
  return color;
}

function generateColors() {
  boxes.forEach(box => {
    const color = getRandomColor();
    box.style.background = color;
    box.textContent = color;
  });
}

boxes.forEach(box => {
  box.addEventListener('click', () => {
    navigator.clipboard.writeText(box.textContent);
    alert(`Copied ${box.textContent} to clipboard!`);
  });
});

document.getElementById('generate').addEventListener('click', generateColors);

// Generate initial colors
generateColors();
