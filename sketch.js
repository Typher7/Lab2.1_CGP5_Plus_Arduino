let serial; // Variable for the serial port
let sphere_size; // Variable for the size of the circle
let photosensor_value = 0; // Variable for the value from the photosensor
let shape; 


function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  

  // Instantiate the serial communication
  serial = new p5.SerialPort();

  // Specify the port and baud rate
  serial.open("COM4");
  serial.on("data", serialEvent); // Callback for receiving data
}

function draw() {
  background(0);

  ambientLight(150); // Add some ambient light
  directionalLight(255, 255, 255, 1, 1, -1);

  orbitControl();
  
  sphere_size = map(photosensor_value, 0, 1023, 10, 150);

  // Map the photosensor value to a hue value for coloring the sphere
  let hue = map(photosensor_value, 150, 1023, 0, 360);
  ambientMaterial(hue, 100, 100);
  colorMode(HSB, 360, 100, 100);
  
  sphere(sphere_size);
  console.log(photosensor_value);
}

// Callback to handle incoming serial data
function serialEvent() {
  let data = serial.readLine(); // Reads  incoming data

  if (data) {
    try {
      photosensor_value = int(trim(data)); // Parse the data as an integer
    }
    catch (err) {
      // Handle any parsing error
      console.log("Error parsing data: " + err);
    }
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}