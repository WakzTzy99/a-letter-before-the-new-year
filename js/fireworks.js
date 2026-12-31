export class FireworkShow {
  constructor() {
    this.canvas = document.getElementById("global-canvas");
    this.context = this.canvas?.getContext("2d");
    this.particles = [];
    this.launches = [];
    this.running = false;
    this.lastLaunch = 0;
    this.animationFrame = null;
    this.colors = ["#D8B46A", "#C98291", "#FFFDF9", "#8E6B9E", "#E6C98A"];
  }

  resize() {
    if (!this.canvas || !this.context) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(window.innerWidth * ratio);
    this.canvas.height = Math.floor(window.innerHeight * ratio);
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  start() {
    this.resize();
    if (this.running) return;
    this.running = true;
    this.lastLaunch = 0;
    this.launch();
    this.animate();
  }

  stop() {
    this.running = false;
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
    this.animationFrame = null;
    this.particles = [];
    this.context?.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  launch(originX, originY) {
    if (!this.running || !this.context) return;
    const mobile = window.innerWidth < 600;
    const x = originX ?? 80 + Math.random() * (window.innerWidth - 160);
    const y = originY ?? 80 + Math.random() * (window.innerHeight * 0.46);
    const color = this.colors[Math.floor(Math.random() * this.colors.length)];
    const count = mobile ? 38 : 62;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed = 1.2 + Math.random() * (mobile ? 2.5 : 3.8);
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
        size: 1 + Math.random() * 1.8,
        color,
        trail: []
      });
    }
  }

  animate(time = 0) {
    if (!this.running) return;
    this.context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    if (time - this.lastLaunch > 1150) {
      this.launch();
      this.lastLaunch = time;
    }

    this.particles = this.particles.filter((particle) => particle.life > 0);
    for (const particle of this.particles) {
      particle.trail.push({ x: particle.x, y: particle.y });
      if (particle.trail.length > 4) particle.trail.shift();

      particle.vx *= 0.985;
      particle.vy *= 0.985;
      particle.vy += 0.018;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life -= particle.decay;

      this.context.globalAlpha = Math.max(0, particle.life);
      this.context.fillStyle = particle.color;
      this.context.beginPath();
      this.context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.context.fill();

      if (particle.trail.length > 1) {
        this.context.beginPath();
        this.context.moveTo(particle.trail[0].x, particle.trail[0].y);
        for (const point of particle.trail) this.context.lineTo(point.x, point.y);
        this.context.strokeStyle = particle.color;
        this.context.globalAlpha = particle.life * 0.25;
        this.context.stroke();
      }
    }
    this.context.globalAlpha = 1;
    this.animationFrame = requestAnimationFrame((nextTime) => this.animate(nextTime));
  }
}
