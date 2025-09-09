let s3 = function(p) {
  let images = [];
  let eyes = [];
  const eyeSize = 500; // huge eyes
  let spawning = false;

  p.preload = function() {
    let paths = ['assets/eye1.png', 'assets/Eye2.png', 'assets/Eye3.png'];
    for (let i = 0; i < paths.length; i++) {
      images[i] = p.loadImage(paths[i]);
    }
  }

  p.setup = function() {
    p.createCanvas(400, 400);
    p.imageMode(p.CENTER);
  }

  p.draw = function() {
    p.background(0);

    // Draw all eyes
    for (let i = 0; i < eyes.length; i++) {
      let e = eyes[i];
      p.image(e.img, e.x, e.y, e.size, e.size);
    }

    if (spawning) {
      // Spawn multiple eyes per frame across full canvas, allowing some to go off edges
      for (let i = 0; i < 10; i++) { // faster coverage
        let img = images[Math.floor(Math.random() * images.length)];
        let newX = p.random(-eyeSize/2, p.width + eyeSize/2);
        let newY = p.random(-eyeSize/2, p.height + eyeSize/2);
        eyes.push({ x: newX, y: newY, img: img, size: eyeSize });
      }
    } else {
      // Remove eyes at same rate they appear
      for (let i = 0; i < 10; i++) {
        if (eyes.length > 0) eyes.pop();
      }
    }
  }

  p.mousePressed = function() {
    // Toggle spawning/removal only if click is inside the canvas
    if (p.mouseX >= 0 && p.mouseX <= p.width &&
        p.mouseY >= 0 && p.mouseY <= p.height) {
      spawning = !spawning;
    }
  }
}

new p5(s3);













