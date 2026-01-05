var root = document.documentElement;
var toggleBtn = document.getElementById("theme-toggle");
var toggleLabel = document.querySelector(".theme-toggle-label");
var knob = document.querySelector(".theme-toggle-knob");

// Agar HTML me ye inner elements nahi bane hue, bana lo:
if (!toggleLabel || !knob) {
  // create structure: <div class="theme-toggle-inner"></div><div class="theme-toggle-knob">🌙</div><span class="theme-toggle-label">Dark</span>
  toggleBtn.innerHTML = '';
  var inner = document.createElement("div");
  inner.className = "theme-toggle-inner";
  var k = document.createElement("div");
  k.className = "theme-toggle-knob";
  k.textContent = "🌙";
  var label = document.createElement("span");
  label.className = "theme-toggle-label";
  label.textContent = "Dark";
  toggleBtn.appendChild(inner);
  toggleBtn.appendChild(k);
  toggleBtn.appendChild(label);
  knob = k;
  toggleLabel = label;
}

// Load saved theme
var saved = localStorage.getItem("portfolio-theme");
if (saved === "light" || saved === "dark") {
  root.setAttribute("data-theme", saved);
}

function updateToggleUI() {
  var theme = root.getAttribute("data-theme");
  if (theme === "light") {
    knob.textContent = "☀️";
    toggleLabel.textContent = "Light";
  } else {
    knob.textContent = "🌙";
    toggleLabel.textContent = "Dark";
  }
}

toggleBtn.onclick = function () {
  var current = root.getAttribute("data-theme");
  var next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
  updateToggleUI();
};

updateToggleUI();
