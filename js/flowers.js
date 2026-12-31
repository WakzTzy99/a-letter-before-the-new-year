export class FlowerAtmosphere {
  constructor() {
    this.layer = document.getElementById("petal-layer");
    this.timer = null;
  }

  start() {
    if (this.timer || !this.layer) return;
    this.createPetals(window.innerWidth < 600 ? 8 : 14);
  }

  stop() {
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  createPetals(count) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) count = 3;

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--duration", `${10 + Math.random() * 10}s`);
      petal.style.setProperty("--delay", `${-Math.random() * 16}s`);
      petal.style.setProperty("--drift-a", `${-35 + Math.random() * 70}px`);
      petal.style.setProperty("--drift-b", `${-55 + Math.random() * 110}px`);
      petal.style.setProperty("--drift-c", `${-45 + Math.random() * 90}px`);
      petal.style.setProperty("--drift-d", `${-35 + Math.random() * 70}px`);
      petal.style.scale = `${0.65 + Math.random() * 0.75}`;
      this.layer.appendChild(petal);
    }
  }

  clear() {
    this.layer?.replaceChildren();
  }
}
