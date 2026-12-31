import { MusicController } from "./music.js";
import { FlowerAtmosphere } from "./flowers.js";
import { EnvelopeController } from "./envelope.js";
import { LetterController } from "./letter.js";
import { FireworkShow } from "./fireworks.js";
import { goToScene, replay } from "./transitions.js";

const music = new MusicController();
const flowers = new FlowerAtmosphere();
const fireworks = new FireworkShow();
const letter = new LetterController();
let envelope;

envelope = new EnvelopeController(() => letter.start());

const continueButton = document.getElementById("continue-button");
const celebrateButton = document.getElementById("celebrate-button");
const fireworkButton = document.getElementById("firework-button");
const finalButton = document.getElementById("final-button");
const replayButton = document.getElementById("replay-button");
const fullscreenButton = document.getElementById("fullscreen-button");

continueButton?.addEventListener("click", () => {
  goToScene("intro", "envelope-scene");
  flowers.start();
  music.play();
});

celebrateButton?.addEventListener("click", () => {
  letter.reset();
  goToScene("letter-scene", "celebration");
  fireworks.start();
});

fireworkButton?.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  fireworks.launch(rect.left + rect.width / 2, rect.top - 20);
});

fireworkButton?.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch") {
    fireworks.launch(event.clientX, event.clientY);
  }
});

finalButton?.addEventListener("click", () => {
  fireworks.stop();
  goToScene("celebration", "final");
});

replayButton?.addEventListener("click", () => {
  fireworks.stop();
  flowers.clear();
  letter.reset();
  envelope.reset();
  replay();
  flowers.start();
});

fullscreenButton?.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      fullscreenButton.setAttribute("aria-label", "Exit fullscreen");
    } else {
      await document.exitFullscreen();
      fullscreenButton.setAttribute("aria-label", "Enter fullscreen");
    }
  } catch {
    fullscreenButton.setAttribute("title", "Fullscreen unavailable");
  }
});

window.addEventListener("resize", () => {
  if (document.getElementById("celebration")?.classList.contains("active")) {
    fireworks.resize();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (fireworks.running) fireworks.stop();
  } else if (document.getElementById("celebration")?.classList.contains("active")) {
    fireworks.start();
  }
});
