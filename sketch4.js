const s4 = (p) => {
  let spirals = [];
  let minDist = 10;
  let mySound;

  p.preload = () => {
    try {
      mySound = p.loadSound('assets/menu.mp3');
    } catch (err) {
      console.warn('Sound failed to load', err);
    }
  };

  p.setup = () => {
    const c = p.createCanvas(400, 400);
    c.parent('sketch4');
    p.background(100, 45, 80); // initial background
  };

  p.draw = () => {
    // Subtle fading trail
    p.fill(55, 40, 40,5); // alpha < 255 gives fading effect
    p.noStroke();
    p.rect(0, 0, p.width, p.height);

    // Update and display spirals
    for (let sObj of spirals) {
      sObj.update();
      sObj.display();
    }
  };

  p.mousePressed = () => {
    if (p.mouseX >= 0 && p.mouseX <= p.width &&
        p.mouseY >= 0 && p.mouseY <= p.height) {

      let tooClose = spirals.some(sObj => p.dist(p.mouseX, p.mouseY, sObj.x, sObj.y) < minDist);
      if (!tooClose) addSpiral(p.mouseX, p.mouseY);
    }
  };

  function addSpiral(x, y) {
    let startAngle = p.random(p.TWO_PI);
    let startScalar = p.random(2, 5);
    let speed = p.random(0.08, 0.15);
    spirals.push(new Spiral(x, y, startAngle, startScalar, speed));

if (mySound && mySound.isLoaded()) {
  mySound.stop();   // stop any currently playing sound
  mySound.play();   // play from the beginning
}

  }

  class Spiral {
    constructor(x, y, angle, scalar, speed) {
      this.x = x;
      this.y = y;
      this.angle = angle;
      this.scalar = scalar;
      this.speed = speed;
      this.growthRate = speed * 1.2;
      this.prevX = this.x + p.cos(this.angle) * this.scalar;
      this.prevY = this.y + p.sin(this.angle) * this.scalar;
      this.col = p.color(255);
      this.active = true;
    }

    update() {
      if (!this.active) return;
      this.angle += this.speed;
      this.scalar += this.growthRate;
      if (this.scalar > 100) this.active = false;
    }

    display() {
      if (!this.active) return;
      let x = this.x + p.cos(this.angle) * this.scalar;
      let y = this.y + p.sin(this.angle) * this.scalar;
      p.stroke(this.col);
      p.strokeWeight(1.5);
      p.line(this.prevX, this.prevY, x, y);
      this.prevX = x;
      this.prevY = y;
    }
  }
};

new p5(s4, 'sketch4');







