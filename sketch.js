let rotationAngle = 0;
const distMouse = 0;     // distance threshold for mouth rotation
const mouseX = 180;
const mouseY = 200;

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
  ellipseMode(CENTER);
}

function draw() {
  background(110);

 

  // Face
  fill(255, 255, 0);
  ellipse(200, 200, 300, 300);

  // Eyes
  fill(0);
  ellipse(150, 150, 50, 100);
  ellipse(240, 150, 50, 100);

  // Check distance between mouse and mouth center
  let d = dist(mouseX, mouseY, mouseX, mouseY);

  // If mouse is near mouth, rotate mouth
  if (d < distMouse) {
    rotationAngle += 5;  // rotation speed
  }

  // Draw rotating mouth
  
  translate(mouseX, mouseY);
  print(d)
  rotate(rotationAngle)
  fill(0);
  ellipse(10, 80, 50, 100);  // mouth ellipse centered at origin here
  
}
