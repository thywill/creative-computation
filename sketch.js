let img;


let asciiChars = "@#MW8BNX&%$0OHnxsSEC+*=\\/|()[]{}-:;,'\"` .";

function preload() {
  img = loadImage('assets/annabella3.jpg');
}

function setup() {
  createCanvas(1200, 1200);
  textFont('monospace');
  img.resize(width, height);
  img.loadPixels();
  noLoop();
}

function draw() {
  background(228, 218, 209);
  textAlign(CENTER, CENTER);

  // === Tunables ===

  const blockSize = 10;     
  const sampleStep = 1;    
  const gamma = 0.95;      
  const contrast = 1.4;   
  const minAlpha = 90;    
  const maxAlpha = 255;
  const invert = false;   

  textSize(blockSize * 1.6);


  blendMode(BLEND);

  for (let y = 0; y < img.height; y += blockSize) {
    for (let x = 0; x < img.width; x += blockSize) {

      // Average luminance in this block (perceptual weights)
      let sum = 0, count = 0;
      for (let yy = y; yy < y + blockSize && yy < img.height; yy += sampleStep) {
        for (let xx = x; xx < x + blockSize && xx < img.width; xx += sampleStep) {
          const idx = (xx + yy * img.width) * 4;
          const r = img.pixels[idx + 0];
          const g = img.pixels[idx + 1];
          const b = img.pixels[idx + 2];
          const L = 0.2126 * r + 0.7152 * g + 0.0722 * b; 
          sum += L; count++;
        }
      }
      let lum = sum / max(1, count);

      
      let n = lum / 255.0;
      n = pow(n, gamma);
      n = (n - 0.5) * contrast + 0.5;
      n = constrain(n, 0, 1);
      const adj = n * 255;

      // ---- Correct mapping (no inversion) ----
      // Palette is dark→light, so darker pixels (low adj) pick low indices.
      let idxChar = map(adj, 0, 255, 0, asciiChars.length - 1);
      if (invert) idxChar = asciiChars.length - 1 - idxChar;
      idxChar = floor(constrain(idxChar, 0, asciiChars.length - 1));
      const glyph = asciiChars.charAt(idxChar);

      // Opacity modulation adds depth without flipping tones
      const a = map(adj, 0, 255, maxAlpha, minAlpha);
      fill(35, 6, 3);
      noStroke();
      text(glyph, x + blockSize / 2, y + blockSize / 2);
    }
  }
}
