class pendulum {
  constructor(origin_, r_) {

  // offset that allows noise to cause flickering effect
  this.xoff = 0.1;
  this.noise = noise(random(0,255));

  this.origin = origin_.copy();
  this.position = createVector();
  this.r = r_;
  this.angle = PI/4;

  this.aVelocity = 0.0;
  this.damping = 1;

  // sets radius
  this.ballr = 60;

  // function called by sketch display and upate position of pendulum
  this.go = function() {
    this.display();
    this.update();
  };

  // Function to update position
  this.update = function() {
    var gravity = 1;                                             
    this.aAcceleration = (-1 * gravity / this.r) * sin(this.angle);  
    this.aVelocity += this.aAcceleration;                            
    this.aVelocity *= this.damping;                                 
    this.angle += this.aVelocity;                                 
  };

  // Function to display pendulum
  this.display = function() {

    this.position.set(this.r*sin(this.angle), this.r*cos(this.angle), 0);         
    this.position.add(this.origin);

    stroke(255);
    strokeWeight(0.5);

    // Draw the arm
    line(this.origin.x, this.origin.y, this.position.x, this.position.y);
    ellipseMode(CENTER);

    // use of noise seed allows balls to flicker on "orangish" color
    noiseSeed(random(-1000,1000));
    fill(170,this.noise,0);

    // Draw the ball
    ellipse(this.position.x, this.position.y, this.ballr, this.ballr);

    // Use of Noise to create flickering effect on balls
    this.noise = map(noise(this.xoff), 0, 1, 0, 255);
    this.xoff += 0.5;
  };
};
}