let bubbles = [],
  shades = [],
  baseColor,
  lockedShade = -1;
function setup() {
  createCanvas(window.innerWidth, window.innerHeight);
  baseColor = color("#4da6ff");
  colorMode(RGB);
  generateShades();
  noStroke();
}
function windowResized() {
  resizeCanvas(window.innerWidth, window.innerHeight);
}
function draw() {
  background(12);
  for (let i = bubbles.length - 1; i >= 0; i--) {
    bubbles[i].update();
    bubbles[i].draw();
    if (bubbles[i].dead) bubbles.splice(i, 1);
  }
}
function mouseDragged() {
  for (let i = 0; i < floor(random(1, 4)); i++) {
    let sz = random(1.25, 7.5),
      idx = lockedShade === -1 ? floor(random(0, 5)) : lockedShade;
    bubbles.push(
      new Bubble(mouseX + random(-3, 3), mouseY + random(-3, 3), sz, idx)
    );
  }
}
function keyPressed() {
  if (key === "c" || key === "C") bubbles = [];
  if (key === "r" || key === "R") {
    let rand = "#" + floor(random(0, 16777215)).toString(16).padStart(6, "0");
    baseColor = color(rand);
    generateShades();
  }
  if (key >= "1" && key <= "5") lockedShade = int(key) - 1;
  if (key === "0") lockedShade = -1;
}
function generateShades() {
  shades = [];
  for (let i = 0; i < 5; i++) {
    let t = map(i, 0, 4, 0.2, 0.9);
    shades.push(lerpColor(color(255), baseColor, t));
  }
}
class Bubble {
  constructor(x, y, size, shadeIndex) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.baseSize = size;
    this.shade = shades[shadeIndex % shades.length];
    this.alpha = random(180, 255);
    this.vx = random(-0.3, 0.3);
    this.vy = random(-0.6, -0.1);
    this.life = random(60, 160);
    this.age = 0;
    this.dead = false;
    this.rotation = random(TWO_PI);
    this.drot = random(-0.01, 0.01);
  }
  update() {
    this.x += this.vx + noise(this.x * 0.01, this.y * 0.01) * 0.6 - 0.3;
    this.y += this.vy;
    this.age++;
    this.size = this.baseSize * (1 + this.age / 200);
    if (this.age > this.life) {
      this.alpha -= 4;
      if (this.alpha <= 0) this.dead = true;
    }
  }
  draw() {
    push();
    translate(this.x, this.y);
    rotate(this.rotation);
    this.rotation += this.drot;
    for (let g = 3; g >= 1; g--) {
      let a = this.alpha * (0.12 * g);
      fill(red(this.shade), green(this.shade), blue(this.shade), a);
      ellipse(0, 0, this.size * (1 + g * 0.28));
    }
    fill(red(this.shade), green(this.shade), blue(this.shade), this.alpha);
    ellipse(0, 0, this.size);
    fill(255, 255, 255, this.alpha * 0.5);
    ellipse(
      -this.size * 0.18,
      -this.size * 0.18,
      this.size * 0.22,
      this.size * 0.14
    );
    pop();
  }
}
