export function goToScene(currentId, nextId) {
  const current = document.getElementById(currentId);
  const next = document.getElementById(nextId);

  if (current) {
    current.classList.remove("active");
  }

  if (next) {
    next.scrollTop = 0;
    window.setTimeout(() => next.classList.add("active"), 160);
  }

  window.dispatchEvent(new CustomEvent("scenechange", {
    detail: { from: currentId, to: nextId }
  }));
}

export function replay() {
  document.querySelectorAll(".scene").forEach((scene) => scene.classList.remove("active"));
  const intro = document.getElementById("intro");
  if (intro) {
    window.requestAnimationFrame(() => intro.classList.add("active"));
  }

  window.dispatchEvent(new CustomEvent("scenechange", {
    detail: { from: "replay", to: "intro" }
  }));
}
