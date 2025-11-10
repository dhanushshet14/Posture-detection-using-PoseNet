# Posture Detection using PoseNet

A real-time pose detection web application using PoseNet and ml5.js that tracks human body keypoints through webcam and overlays fun AR filters on detected facial features.

## Project Overview

This project demonstrates the power of machine learning in the browser using PoseNet, a pre-trained deep learning model that can detect human poses in real-time. The application captures video from the user's webcam, identifies body keypoints (nose, eyes, shoulders, etc.), and overlays images on specific facial features, creating an augmented reality (AR) filter effect.

## Features

✨ **Real-Time Pose Detection** - Detects 17 body keypoints in real-time
✨ **Webcam Integration** - Uses browser webcam for live video capture
✨ **Skeleton Visualization** - Draws skeleton connections between keypoints
✨ **AR Filters** - Overlays images on face, eyes, and mouth
✨ **Mirror Effect** - Flips video horizontally for natural interaction
✨ **Responsive Scaling** - Dynamically adjusts overlay sizes based on face dimensions
✨ **Browser-Based** - No installation required, runs entirely in the browser

## Technology Stack

- **p5.js** - Creative coding library for graphics and video capture
- **ml5.js** - Machine learning library built on TensorFlow.js
- **PoseNet** - Pre-trained model for real-time human pose estimation
- **HTML5** - Web structure
- **JavaScript** - Application logic

## Project Structure

```
Posture detection using PoseNet/
│
├── index.html              # Main HTML file
├── sketch.js               # JavaScript logic and PoseNet implementation
├── images/
│   ├── shahrukh.png       # Face overlay image
│   ├── spects.png         # Glasses/spectacles overlay
│   └── cigar.png          # Cigar/smoke overlay
└── README.md              # Project documentation
```

## How It Works

### 1. Video Capture
- Captures live video feed from user's webcam using p5.js
- Creates 800x500 canvas for rendering
- Hides original video element and displays processed version

### 2. PoseNet Model
- Loads pre-trained PoseNet model from ml5.js
- Detects 17 keypoints on the human body:
  - **Face:** nose, left eye, right eye, left ear, right ear
  - **Upper Body:** left shoulder, right shoulder, left elbow, right elbow, left wrist, right wrist
  - **Lower Body:** left hip, right hip, left knee, right knee, left ankle, right ankle

### 3. Pose Detection
- Continuously analyzes video frames
- Identifies keypoint positions (x, y coordinates)
- Calculates confidence scores for each keypoint
- Generates skeleton connections between related keypoints

### 4. AR Filter Application
The application overlays three images:

**Face Overlay:**
- Positioned at nose keypoint
- Scaled based on eye distance
- Covers entire face area

**Glasses/Spectacles:**
- Positioned between both eyes
- Aligned with eye level
- Scaled proportionally to face width

**Cigar/Smoke:**
- Positioned below nose (mouth area)
- Scaled based on face dimensions
- Creates realistic placement effect

### 5. Dynamic Scaling
- Calculates eye distance for face size estimation
- Adjusts overlay sizes proportionally
- Maintains aspect ratios for natural appearance
- Adapts to user distance from camera

## Installation and Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Webcam access
- Internet connection (for CDN libraries)

### Running the Project

#### Method 1: Local Server (Recommended)

1. **Navigate to project directory**
```bash
cd "Posture detection using PoseNet"
```

2. **Start a local server**

Using Python 3:
```bash
python -m http.server 8000
```

Using Python 2:
```bash
python -m SimpleHTTPServer 8000
```

Using Node.js (http-server):
```bash
npx http-server -p 8000
```

3. **Open in browser**
```
http://localhost:8000
```

4. **Allow webcam access** when prompted

#### Method 2: Live Server Extension (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Troubleshooting

**Webcam not working:**
- Ensure browser has webcam permissions
- Check if another application is using the webcam
- Try a different browser

**Images not loading:**
- Verify images exist in the `images/` folder
- Check browser console for errors
- Ensure local server is running (not opening file directly)

**Slow performance:**
- Close other browser tabs
- Ensure good lighting for better detection
- Try reducing canvas size in code

## PoseNet Keypoints

PoseNet detects 17 keypoints:

| ID | Keypoint Name | Description |
|----|---------------|-------------|
| 0  | nose          | Tip of the nose |
| 1  | leftEye       | Left eye center |
| 2  | rightEye      | Right eye center |
| 3  | leftEar       | Left ear |
| 4  | rightEar      | Right ear |
| 5  | leftShoulder  | Left shoulder |
| 6  | rightShoulder | Right shoulder |
| 7  | leftElbow     | Left elbow |
| 8  | rightElbow    | Right elbow |
| 9  | leftWrist     | Left wrist |
| 10 | rightWrist    | Right wrist |
| 11 | leftHip       | Left hip |
| 12 | rightHip      | Right hip |
| 13 | leftKnee      | Left knee |
| 14 | rightKnee     | Right knee |
| 15 | leftAnkle     | Left ankle |
| 16 | rightAnkle    | Right ankle |

## Code Explanation

### Key Functions

**setup()**
- Initializes canvas and video capture
- Loads PoseNet model
- Loads overlay images
- Sets up pose detection callback

**receivedPoses(poses)**
- Callback function triggered when poses are detected
- Extracts keypoint coordinates
- Updates global variables for rendering

**draw()**
- Main rendering loop (runs continuously)
- Displays mirrored video feed
- Draws skeleton connections
- Overlays images on detected features
- Scales overlays based on face dimensions

**modelLoaded()**
- Callback when PoseNet model finishes loading
- Logs confirmation to console

### Key Variables

```javascript
capture         // Video capture object
posenet         // PoseNet model instance
noseX, noseY    // Nose coordinates
reyeX, reyeY    // Right eye coordinates
leyeX, leyeY    // Left eye coordinates
singlePose      // Detected pose data
skeleton        // Skeleton connection data
```

## Customization

### Change Overlay Images
Replace images in the `images/` folder:
```javascript
actor_img = loadImage('images/your_face.png');
specs = loadImage('images/your_glasses.png');
smoke = loadImage('images/your_accessory.png');
```

### Adjust Canvas Size
```javascript
createCanvas(1280, 720); // Change to desired dimensions
capture.size(1280, 720);
```

### Modify Overlay Positions
```javascript
// Adjust multipliers for different positioning
let specSize = eyeDistance * 3.0;  // Larger glasses
let smokeSize = eyeDistance * 1.5; // Larger cigar
```

### Change Skeleton Color
```javascript
stroke(0, 255, 0); // Green skeleton
// or
stroke(255, 255, 0); // Yellow skeleton
```

## Use Cases

🎭 **Entertainment & Social Media**
- AR filters for video calls
- Fun photo booth applications
- Social media content creation

🏋️ **Fitness & Health**
- Posture correction applications
- Exercise form monitoring
- Physical therapy assistance

🎮 **Gaming**
- Motion-controlled games
- Virtual reality interactions
- Gesture-based controls

🎨 **Creative Applications**
- Interactive art installations
- Performance capture
- Animation reference

📚 **Education**
- Anatomy learning tools
- Movement analysis
- Interactive demonstrations

## Technical Details

### PoseNet Architecture
- Based on MobileNet or ResNet
- Single-person or multi-person detection
- Runs at 30+ FPS on modern hardware
- Lightweight enough for browser execution

### Performance Optimization
- Uses GPU acceleration when available
- Efficient keypoint detection algorithm
- Optimized for real-time processing
- Minimal latency between detection and rendering

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+

## Limitations

⚠️ **Lighting Conditions** - Requires adequate lighting for accurate detection
⚠️ **Single Person** - Current implementation tracks one person at a time
⚠️ **Face Orientation** - Works best with frontal face view
⚠️ **Distance** - Optimal detection at 1-3 meters from camera
⚠️ **Processing Power** - Performance depends on device capabilities

## Future Enhancements

- Multi-person pose detection
- Additional AR filters and effects
- Pose classification (sitting, standing, exercising)
- Recording and playback functionality
- Mobile device optimization
- Hand gesture recognition
- Full-body tracking for fitness applications
- Integration with TensorFlow.js for custom models
- Pose comparison for exercise form checking
- Real-time posture correction alerts
- Export functionality for captured images
- Filter selection UI
- Adjustable detection sensitivity

## Privacy & Security

🔒 **Data Privacy:**
- All processing happens locally in the browser
- No video data is sent to external servers
- No data storage or recording
- Webcam access only when explicitly granted

## Dependencies

```html
<!-- p5.js - Creative coding library -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.4.0/p5.min.js"></script>

<!-- p5.sound - Audio library (optional) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.4.0/addons/p5.sound.min.js"></script>

<!-- ml5.js - Machine learning library -->
<script src="https://unpkg.com/ml5@0.12.2/dist/ml5.min.js"></script>
```

## Learning Resources

- [ml5.js Documentation](https://learn.ml5js.org/)
- [PoseNet Overview](https://www.tensorflow.org/lite/examples/pose_estimation/overview)
- [p5.js Reference](https://p5js.org/reference/)
- [TensorFlow.js](https://www.tensorflow.org/js)

## Contributing

Contributions are welcome! Areas for improvement:
- Additional AR filters and effects
- UI for filter selection
- Performance optimizations
- Mobile responsiveness
- Multi-person detection
- Pose classification features

## License

This project is open source and available for educational and personal use.

## Acknowledgments

- ml5.js community for the accessible machine learning library
- TensorFlow team for PoseNet model
- p5.js for creative coding framework
- Google for PoseNet research and development

---

**Note:** This project demonstrates real-time pose estimation in the browser using pre-trained deep learning models. It showcases the accessibility of machine learning for creative applications without requiring extensive ML knowledge or powerful hardware.

## Contact

For questions, suggestions, or collaboration opportunities, please open an issue in the repository.

---

**Fun Fact:** PoseNet can detect poses at 30+ frames per second, making it perfect for real-time interactive applications!
