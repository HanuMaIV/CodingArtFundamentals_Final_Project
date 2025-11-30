// multiplier to allow different string lengths while preserving the pendulum wave string ratios
let multiplier = 2.5;

// array to hold different string length values that coincide with pendulum wave ratios
let stringLengths = [];

// array for holding pendulum instances 
let pendulums = [];

function setup()  {

  createCanvas(windowWidth,windowHeight);
  // shadow effect
  drawingContext.shadowOffsetX = 10;
  drawingContext.shadowOffsetY = 10;
  drawingContext.shadowBlur = 5;
  drawingContext.shadowColor = 'black';

  stringLengths = [217.5,224.94,232.76,241,249.69,258.85,268.53,278.75,289.58,301.05];

  for (let i = 0; i < stringLengths.length; i++)
    {
      pendulums[i] = new pendulum(createVector(width/2,0),stringLengths[i] * multiplier);
    }

}

function draw() {
  background(0);

  for (let i = 0; i < pendulums.length; i++)
    {
      pendulums[i].go();
    }

}