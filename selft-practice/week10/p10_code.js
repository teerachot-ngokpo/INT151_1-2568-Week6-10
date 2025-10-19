document.addEventListener("DOMContentLoaded", () => {
  const savedBg = localStorage.getItem("bgColor");
  const savedFont = localStorage.getItem("fontColor");
  const savedSize = localStorage.getItem("fontSize");

  if (savedBg) document.body.style.backgroundColor = savedBg;
  if (savedFont) document.body.style.color = savedFont;
  if (savedSize) applyFontSize(savedSize);

  if (savedBg) document.getElementById("bgColor").value = savedBg;
  if (savedFont) document.getElementById("fontColor").value = savedFont;
  if (savedSize) document.getElementById("fontSize").value = savedSize;
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const bg = document.getElementById("bgColor").value;
  const font = document.getElementById("fontColor").value;
  const size = document.getElementById("fontSize").value;

  localStorage.setItem("bgColor", bg);
  localStorage.setItem("fontColor", font);
  localStorage.setItem("fontSize", size);

  document.body.style.backgroundColor = bg;
  document.body.style.color = font;
  applyFontSize(size);
});

function applyFontSize(size) {
  switch (size) {
    case "small":
      document.body.style.fontSize = "14px";
      break;
    case "medium":
      document.body.style.fontSize = "18px";
      break;
    case "large":
      document.body.style.fontSize = "24px";
      break;
  }
}

document.getElementById("resetBtn").addEventListener("click", () => {
  localStorage.clear();
  document.body.style.backgroundColor = "#ffffff";
  document.body.style.color = "#000000";
  document.body.style.fontSize = "18px";

  document.getElementById("bgColor").value = "#ffffff";
  document.getElementById("fontColor").value = "#000000";
  document.getElementById("fontSize").value = "medium";
});
