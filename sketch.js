function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background("#00ff00");
  noLoop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  //piclient.imageData();
}
