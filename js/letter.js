export const LETTER = {
  paragraphs: [
    "Before this year ends, there's something I've been wanting to tell you.",
    "I know that I wasn't the boyfriend you deserved. I made mistakes, and I know that some of my actions hurt you in ways I may never fully understand.",
    "I'm sorry for the times I ghosted you, for not updating you, for making you feel ignored, and for not giving you the time, attention, and reassurance you deserved, even when we were still together.",
    "You shouldn't have had to wonder where I was, question whether I still cared, or feel like you were asking for too much .",
    "I know that being in a relationship means more than simply having someone to call your partner. It means being present, communicating, making an effort, and making the other person feel valued. Unfortunately, there were times when I failed to do those things.",
    "I'm not saying these things to make excuses or to ask you to forget what happened. I take responsibility for the way I treated you. You deserved better, and I'm genuinely sorry that I wasn't able to give you that.",
    "Despite everything, I hope life has been treating you kindly. I hope you've found more reasons to smile, more peace in your heart, and people who make you feel appreciated and loved.",
    "As we welcome 2027, I sincerely wish you happiness, good health, success, and all the beautiful things life has to offer.",
    "You don't have to respond to this message, and I don't expect anything from you. I just wanted to acknowledge my mistakes and finally say the apology you deserved to hear.",
    "Thank you for the memories, for the patience you once gave me, and for the part you played in my life.",
    "I'm sorry for the hurt I caused you.",
    "Happy New Year. I genuinely wish you the best, always."
  ],
  signatureLabel: "With sincerity,"
};

export class LetterController {
  constructor() {
    this.content = document.getElementById("letter-content");
    this.paper = document.getElementById("letter-paper");
    this.skipButton = document.getElementById("skip-letter");
    this.celebrateButton = document.getElementById("celebrate-button");
    this.paragraphs = [];
    this.index = 0;
    this.timer = null;
    this.render();
    this.bind();
  }

  render() {
    if (!this.content) return;
    const fragment = document.createDocumentFragment();

    LETTER.paragraphs.forEach((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      fragment.appendChild(paragraph);
    });

    const signature = document.createElement("p");
    signature.className = "signature";
    signature.append(LETTER.signatureLabel, document.createTextNode(" "));
    const name = document.createElement("strong");
    name.textContent = "Alwakim W. Sarabi";
    signature.appendChild(name);
    fragment.appendChild(signature);

    this.content.replaceChildren(fragment);
    this.paragraphs = [...this.content.querySelectorAll("p")];
  }

  bind() {
    this.skipButton?.addEventListener("click", () => this.revealAll());
  }

  start() {
    this.index = 0;
    this.paper?.classList.add("visible");
    this.paragraphs.forEach((paragraph) => paragraph.classList.remove("revealed"));
    this.celebrateButton.hidden = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 30 : 650;
    window.clearTimeout(this.timer);
    this.timer = window.setInterval(() => {
      if (this.index >= this.paragraphs.length) {
        window.clearInterval(this.timer);
        this.timer = null;
        this.celebrateButton.hidden = false;
        return;
      }
      this.paragraphs[this.index].classList.add("revealed");
      this.index += 1;

      if (this.index >= this.paragraphs.length) {
        window.clearInterval(this.timer);
        this.timer = null;
        this.celebrateButton.hidden = false;
      }
    }, delay);
  }

  revealAll() {
    window.clearInterval(this.timer);
    this.timer = null;
    this.paragraphs.forEach((paragraph) => paragraph.classList.add("revealed"));
    this.celebrateButton.hidden = false;
  }

  reset() {
    window.clearInterval(this.timer);
    this.timer = null;
    this.paper?.classList.remove("visible");
    this.paragraphs.forEach((paragraph) => paragraph.classList.remove("revealed"));
    this.celebrateButton.hidden = true;
  }
}
