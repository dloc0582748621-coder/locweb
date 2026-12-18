(function () {
  const scene = document.createElement("div");
  scene.className = "noel-hieu-ung";
  scene.setAttribute("aria-hidden", "true");

  const snow = document.createElement("div");
  snow.className = "noel-tuyet";

  for (let i = 0; i < 36; i += 1) {
    const flake = document.createElement("span");
    flake.className = "noel-hat-tuyet";
    flake.style.setProperty("--noel-x", `${Math.random() * 100}%`);
    flake.style.setProperty("--noel-size", `${3 + Math.random() * 5}px`);
    flake.style.setProperty("--noel-duration", `${7 + Math.random() * 9}s`);
    flake.style.setProperty("--noel-delay", `${-Math.random() * 16}s`);
    flake.style.setProperty("--noel-drift", `${Math.random() * 100 - 50}px`);
    snow.appendChild(flake);
  }

  scene.appendChild(snow);

  const lights = document.createElement("div");
  lights.className = "noel-day-den";

  const colors = ["#ff3b30", "#ffd60a", "#34c759", "#0a84ff", "#bf5af2", "#ff9f0a"];
  for (let i = 0; i < 24; i += 1) {
    const progress = i / 23;
    const bulb = document.createElement("span");
    bulb.className = "noel-bong-den";
    bulb.style.setProperty("--noel-x", `${progress * 100}%`);
    bulb.style.setProperty("--noel-y", `${8 + Math.sin(progress * Math.PI) * 34}px`);
    bulb.style.setProperty("--noel-color", colors[i % colors.length]);
    bulb.style.setProperty("--noel-delay", `${-(i % 6) * 0.18}s`);
    lights.appendChild(bulb);
  }

  scene.appendChild(lights);

  document.body.appendChild(scene);
})();
