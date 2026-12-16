class Player {
  constructor() {
    this.cx = width / 2;
    this.cy = height / 2;
    this.width = 20;
    this.height = 35;
    this.colour = [240, 30, 30];

    this.xVelocity = 0;
    this.xAcceleration = 0;
    this.maxSpeed = 5;
    this.friction = 0.2;

    this.yVelocity = 0;
    this.gravity = 0.2;
    this.isGrounded = false;

    this.canDash = true;
  }

  draw() {
    push();
    rectMode(CENTER);
    fill(this.colour);
    rect(this.cx, this.cy, this.width, this.height);
    pop();
  } // end of draw

  movement() {
    this.xAcceleration = 0;

    if (keyIsDown(LEFT_ARROW) && keyIsDown(RIGHT_ARROW)) {
      this.xAcceleration = 0;
    }
    if (keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
      this.xAcceleration = -0.2;
      this.xAcceleration = constrain(
        this.xAcceleration,
        -this.maxSpeed,
        this.maxSpeed
      );
    }
    if (keyIsDown(RIGHT_ARROW) && !keyIsDown(LEFT_ARROW)) {
      this.xAcceleration = 0.2;
      this.xAcceleration = constrain(
        this.xAcceleration,
        -this.maxSpeed,
        this.maxSpeed
      );
    }

    if (keyIsDown(UP_ARROW) && this.isGrounded) {
      this.yVelocity -= 7;
    }
  } // end of movement

  applyGravity() {
    if (this.cy >= 700 - this.height / 2 && this.yVelocity >= 0) {
      this.isGrounded = true;
      this.canDash = true
      this.yVelocity = 0;
    } else {
      this.isGrounded = false;
      this.yVelocity += this.gravity;
    }
    this.cy += this.yVelocity;
  } // end of applyGravity

  applyAcceleration() {
    if (this.isGrounded && !keyIsDown(RIGHT_ARROW) && !keyIsDown(LEFT_ARROW)) {
      if (this.xVelocity < 0) {
        this.xVelocity = constrain(
          (this.xVelocity += this.xAcceleration + this.friction),
          -this.maxSpeed,
          this.maxSpeed
        );
      } else {
        this.xVelocity = constrain(
          (this.xVelocity += this.xAcceleration - this.friction),
          -this.maxSpeed,
          this.maxSpeed
        );
      }
    } else {
      this.xVelocity = constrain(
        (this.xVelocity += this.xAcceleration),
        -this.maxSpeed,
        this.maxSpeed
      );
    }
    this.cx += this.xVelocity;
  } // end of applyAcceleration

  dashing() {
    
    if (this.canDash) {
      if (
        keyIsDown(LEFT_ARROW) ||
        keyIsDown(RIGHT_ARROW) ||
        keyIsDown(UP_ARROW) ||
        keyIsDown(DOWN_ARROW)
      ) {
        if (keyIsDown(LEFT_ARROW)) {
          if(this.xVelocity > 0){
            this.xVelocity -= 15
          } else {
            this.xVelocity -= 7;
          }
        }
        if (keyIsDown(RIGHT_ARROW)) {
          if(this.xVelocity < 0){
            this.xVelocity += 15
          } else {
            this.xVelocity += 7;
          }
        }
        if (keyIsDown(UP_ARROW)) {
          if(this.yVelocity > 0){
            this.yVelocity -= 15
          } else {
            this.yVelocity -= 7;
          }
        }
        if (keyIsDown(DOWN_ARROW)) {
          if(this.yVelocity < 0){
            this.yVelocity += 15
          } else {
            this.yVelocity += 7;
          }
        }
      } else {
        this.xVelocity += 7 // defaults to a simple dash to the right
      } // end of if / else (if arrow key held, give the respective velocities)
      this.canDash = false;
    } // end of dash eligibility checker
  } // end of dashing
} // end of player class
