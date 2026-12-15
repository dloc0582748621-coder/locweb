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

  ["trai", "phai"].forEach((side) => {
    const lantern = document.createElement("div");
    lantern.className = `noel-long-den noel-long-den--${side}`;

    const cord = document.createElement("span");
    cord.className = "noel-day-den";
    const body = document.createElement("span");
    body.className = "noel-than-den";
    const tassel = document.createElement("span");
    tassel.className = "noel-tua-den";

    lantern.append(cord, body, tassel);
    scene.appendChild(lantern);
  });

  document.body.appendChild(scene);
})();
