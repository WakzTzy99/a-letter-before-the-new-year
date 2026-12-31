import { goToScene } from "./transitions.js";

export class EnvelopeController {
  constructor(onOpened) {
    this.onOpened = onOpened;
    this.button = document.getElementById("envelope-button");
    this.openButton = document.getElementById("open-button");
    this.skipButton = document.getElementById("skip-envelope");
    this.flowers = document.getElementById("envelope-flowers");
    this.opening = false;
    this.bind();
  }

  bind() {
    this.button?.addEventListener("click", () => this.open());
    this.openButton?.addEventListener("click", () => this.open());
    this.skipButton?.addEventListener("click", () => this.open(true));
  }

  open(skip = false) {
    if (this.opening) return;
    this.opening = true;
    this.flowers?.classList.add("blooming");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.button?.classList.add("opening");

    const delay = skip || reduced ? 80 : 2300;
    window.setTimeout(() => {
      goToScene("envelope-scene", "letter-scene");
      this.onOpened?.();
      window.setTimeout(() => {
        this.button?.classList.remove("opening");
        this.opening = false;
      }, 800);
    }, delay);
  }

  reset() {
    this.opening = false;
    this.button?.classList.remove("opening");
    this.flowers?.classList.remove("blooming");
  }
}
