// sketch2.js
const s2 = (p) => {
  let bg, burnLayer, burnSound;
  let fogParticles = [];

  p.preload = () => {
    // Load assets with logging
    bg = p.loadImage(
      'assets/IMG_7091.jpeg',
      () => console.log('Background image loaded'),
      () => console.error('Failed to load background image')
    );

    burnSound = p.loadSound(
      'assets/fire-noise-159659.mp3',
      () => console.log('Burn sound loaded'),
      () => console.error('Failed to load burn sound')
    );
  };

  p.setup = () => {
    const c = p.createCanvas(400, 400);
    c.parent('sketch2');

    p.noStroke();
    burnLayer = p.createGraphics(p.width, p.height);
    burnLayer.clear();

    // 🔹 Scoped mouse events for this canvas only
    c.mousePressed(() => {
      if (burnSound && !burnSound.isPlaying()) {
        burnSound.loop();
      }
    });

    c.mouseReleased(() => {
      if (burnSound && burnSound.isPlaying()) {
        burnSound.stop();
      }
    });

    c.mouseMoved(() => {
      if (p.mouseIsPressed) {
        for (let i = 0; i < 5; i++) {
          let offsetX = p.random(-15, 15);
          let offsetY = p.random(-15, 15);
          let burnX = p.mouseX + offsetX;
          let burnY = p.mouseY + offsetY;

          burnLayer.noStroke();
          burnLayer.fill(0, 10);
          burnLayer.ellipse(burnX, burnY, p.random(40, 60));

          fogParticles.push(new FogParticle(burnX, burnY, p));
        }
      }
    });
  };

  p.draw = () => {
    p.background(255);
    if (bg) p.image(bg, 0, 0, p.width, p.height);
    p.image(burnLayer, 0, 0);

    for (let i = fogParticles.length - 1; i >= 0; i--) {
      fogParticles[i].update();
      fogParticles[i].show();
      if (fogParticles[i].finished()) fogParticles.splice(i, 1);
    }
  };

  class FogParticle {
    constructor(x, y, p) {
      this.p = p;
      this.pos = p.createVector(x, y);
      this.vel = p.createVector(p.random(-0.2, 0.2), p.random(-0.5, -0.2));
      this.acc = p.createVector(0, 0);
      this.r = p.random(60, 100);
      this.lifetime = 200;
      this.rotation = p.random(p.TWO_PI);
    }

    finished() {
      return this.lifetime < 0;
    }

    update() {
      this.vel.add(this.acc);
      this.pos.add(this.vel);
      this.lifetime -= 2;
    }

    show() {
      let p = this.p;
      p.push();
      p.translate(this.pos.x, this.pos.y);
      p.rotate(this.rotation);
      p.noStroke();

      let alpha1 = this.lifetime * 0.1;
      let alpha2 = this.lifetime * 0.05;

      p.fill(0, alpha1);
      p.ellipse(0, 0, this.r * 1.5, this.r);

      p.fill(0, alpha2);
      p.ellipse(p.random(-10, 10), p.random(-10, 10), this.r, this.r * 0.6);
      p.pop();
    }
  }
};

// Initialize after DOM is loaded
  new p5(s2);




