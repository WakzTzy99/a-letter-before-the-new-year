export class MusicController {
  constructor() {
    this.audio = document.getElementById("background-music");
    this.button = document.getElementById("music-button");
    this.playing = false;
    this.bind();
  }

  bind() {
    this.button?.addEventListener("click", () => this.toggle());
    this.audio?.addEventListener("error", () => this.setUnavailable());
    this.audio?.addEventListener("play", () => this.setPlaying(true));
    this.audio?.addEventListener("pause", () => this.setPlaying(false));
  }

  async toggle() {
    if (!this.audio) return;

    if (this.playing) {
      this.audio.pause();
      return;
    }

    await this.play();
  }

  async play() {
    if (!this.audio) return false;

    try {
      this.audio.volume = 0.42;
      await this.audio.play();
      this.setPlaying(true);
      return true;
    } catch {
      this.setUnavailable();
      return false;
    }
  }

  setPlaying(playing) {
    this.playing = playing;
    this.button?.setAttribute("aria-pressed", String(playing));
    this.button?.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
    document.body.classList.toggle("music-playing", playing);
  }

  setUnavailable() {
    this.setPlaying(false);
    this.button?.setAttribute("title", "Music unavailable");
  }
}
