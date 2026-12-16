let player
let cameraX

function setup() {
  createCanvas(800, 800);
  player = new Player()
}

function draw() {
  background(220);
  push()
  translate(-cameraX, 0)

  
  rectMode(CENTER)
  cameraX = player.cx - width / 2;
  square(width / 2, 1100, 800)
  player.draw()
  player.applyAcceleration()
  player.applyGravity()
  player.movement()

  for(let platform of platforms) {
    platform.draw()
  }
  pop()
}

function keyPressed() {
  if(key === " "){
    player.dashing()
  } // end of if
} // end of keyPressed