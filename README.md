# Lab 2.1: p5.js + Arduino Photosensor Visualization

## Project Overview
This project creates an interactive 3D visualization using p5.js that responds to real-time data from an Arduino photosensor. The visualization displays a sphere that dynamically changes its size and color based on the light intensity detected by the sensor.

## Requirements
- **Hardware:**
  - Arduino board (Uno, Nano, or compatible)
  - Photosensor/photoresistor
  - USB cable for Arduino connection
  
- **Software:**
  - Web browser (Chrome, Firefox, or Edge recommended)
  - p5.serialcontrol app ([Download here](https://github.com/p5-serial/p5.serialcontrol/releases))
  - Arduino IDE (for uploading sensor code to Arduino)

## Setup Instructions

### 1. Hardware Setup
- Connect the photosensor to your Arduino:
  - Photosensor output → Arduino analog pin (e.g., A0)
  - Power and ground connections as per your circuit design

### 2. Arduino Code
Upload code to your Arduino that reads the photosensor values and sends them via serial:
```cpp
void setup() {
  Serial.begin(9600);
}

void loop() {
  int sensorValue = analogRead(A0);
  Serial.println(sensorValue);
  delay(50);
}
```

### 3. Serial Port Configuration
- Launch the p5.serialcontrol application
- Note your Arduino's COM port (update line 15 in sketch.js if different from COM4)
- Ensure the baud rate matches (9600)

### 4. Running the Project
- Open `index.html` in a web browser
- The visualization will start automatically once the serial connection is established

## Features
- **3D Sphere Visualization**: Rendered using p5.js WEBGL mode
- **Real-time Data Integration**: Reads photosensor values via serial communication
- **Dynamic Size Mapping**: Sphere size scales from 10 to 150 pixels based on sensor input (0-1023 range)
- **Color Mapping**: Sphere color changes across the HSB spectrum (hue: 0-360°)
- **Interactive Camera**: Orbit controls allow user to rotate and zoom the 3D view
- **Responsive Design**: Canvas automatically resizes to fit the browser window

## Changes and Effects Report

### Technical Implementation Changes

#### 1. **3D Rendering with WEBGL**
- **Change**: Implemented `createCanvas(windowWidth, windowHeight, WEBGL)` to enable 3D graphics
- **Effect**: Allows rendering of 3D primitives (sphere) with proper lighting and depth perception
- **Impact**: Transforms a basic 2D sensor visualization into an immersive 3D experience

#### 2. **Lighting System**
- **Change**: Added `ambientLight(150)` and `directionalLight(255, 255, 255, 1, 1, -1)`
- **Effect**: Creates realistic shading on the sphere surface, making the 3D form more perceptible
- **Impact**: Significantly improves visual quality and depth perception

#### 3. **Dynamic Size Mapping**
- **Change**: Implemented `map(photosensor_value, 0, 1023, 10, 150)` for sphere size
- **Effect**: Converts raw Arduino sensor values (0-1023) to appropriate pixel dimensions
- **Impact**: Provides clear visual feedback of light intensity changes; prevents sphere from being too small (minimum 10px) or too large (maximum 150px)

#### 4. **HSB Color Mapping**
- **Change**: Switched to HSB color mode and mapped sensor values to hue: `map(photosensor_value, 150, 1023, 0, 360)`
- **Effect**: Sphere transitions through the entire color spectrum as light intensity changes
- **Impact**: Creates a more expressive and visually interesting visualization; the 150 minimum threshold filters out low-light noise

#### 5. **Orbit Control Integration**
- **Change**: Added `orbitControl()` function in the draw loop
- **Effect**: Enables mouse/touch interaction for rotating and zooming the 3D view
- **Impact**: Makes the visualization interactive and allows users to examine the sphere from any angle

#### 6. **Error Handling in Serial Communication**
- **Change**: Wrapped data parsing in try-catch block in `serialEvent()`
- **Effect**: Prevents crashes from malformed or unexpected serial data
- **Impact**: Improves application stability and provides debugging information via console logs

#### 7. **Responsive Canvas**
- **Change**: Implemented `windowResized()` function with `resizeCanvas()`
- **Effect**: Canvas automatically adjusts to browser window size changes
- **Impact**: Ensures optimal viewing experience across different screen sizes and when resizing the browser

### Visual and Functional Effects

**Before Potential Changes:**
- Basic serial communication setup
- Simple data visualization

**After Implementation:**
- Rich 3D visualization with realistic lighting
- Smooth, real-time response to sensor input
- Interactive camera controls for user engagement
- Robust error handling for stable operation
- Professional, polished visual presentation

## Usage
1. Once running, cover the photosensor to see the sphere shrink and change color toward blue/purple tones
2. Expose the photosensor to bright light to see the sphere grow and shift toward red/warm tones
3. Use your mouse to click and drag to rotate the 3D view
4. Scroll to zoom in or out
5. Check the browser console for real-time sensor value logging

## Troubleshooting
- **Sphere not moving**: Check if p5.serialcontrol is running and the correct COM port is specified
- **Connection error**: Verify Arduino is connected and the port name in sketch.js matches your system
- **Erratic values**: Ensure Arduino code is running and sending data at appropriate intervals
- **Black screen**: Check browser console for JavaScript errors

## File Structure
```
Lab2.1_CGP5_Plus_Arduino/
├── index.html          # Main HTML file
├── sketch.js           # p5.js sketch with Arduino integration
├── style.css           # Styling
├── jsconfig.json       # JavaScript configuration
└── libraries/          # p5.js libraries
    ├── p5.min.js
    ├── p5.serialport.js
    └── p5.sound.min.js
```

## Credits
- Built with [p5.js](https://p5js.org/)
- Serial communication via [p5.serialport](https://github.com/p5-serial/p5.serialport)
- Course: Computer Graphics - Wayne State College

## License
Educational project for Computer Graphics coursework.
