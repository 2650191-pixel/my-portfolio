const lines = ["Nothing happened.", "Still nothing.", "Great job doing nothing.", "You're getting good at this.", "Nothing, but faster."];
let n = 0;
document.getElementById("btn").onclick = () => {
  document.getElementById("out").textContent = lines[n++ % lines.length];
};