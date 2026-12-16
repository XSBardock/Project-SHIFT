class Platform {
  constructor (x, y, w, h) {
    this.cx = x;
    this.cy = y;
    this.width = w;
    this.height = h;
  }

  draw() {
    push()
    fill(20)
    rect(this.cx, this.cy, this.width, this.height)
    pop()
  }
}