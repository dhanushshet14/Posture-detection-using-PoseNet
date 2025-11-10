let capture;
let posenet;
let noseX = 0;
let noseY = 0;
let reyeX, reyeY;
let leyeX, leyeY;
let singlePose, skeleton;
let actor_img;
let specs, smoke;

function setup() {
    createCanvas(800, 500);
    capture = createCapture(VIDEO);
    capture.size(800, 500);
    capture.hide();
    
    posenet = ml5.poseNet(capture, modelLoaded);
    posenet.on('pose', receivedPoses);

    actor_img = loadImage('images/shahrukh.png');
    specs = loadImage('images/spects.png');
    smoke = loadImage('images/cigar.png');
}

function receivedPoses(poses) {
    if(poses.length > 0) {
        singlePose = poses[0].pose;
        // Update coordinates for better tracking
        noseX = singlePose.nose.x;
        noseY = singlePose.nose.y;
        reyeX = singlePose.rightEye.x;
        reyeY = singlePose.rightEye.y;
        leyeX = singlePose.leftEye.x;
        leyeY = singlePose.leftEye.y;
        skeleton = poses[0].skeleton;
    }
}

function draw() {
    // Flip the video horizontally for mirror effect
    push();
    translate(width, 0);
    scale(-1, 1);
    image(capture, 0, 0);
    pop();

    if(singlePose) {
        // Calculate face measurements
        let eyeDistance = dist(leyeX, leyeY, reyeX, reyeY);
        let faceWidth = eyeDistance * 2.5; // Approximate face width
        let faceHeight = faceWidth * 1.3; // Approximate face height

        // Draw facial feature points for debugging
        fill(255, 0, 0);
        noStroke();
        
        // Draw skeleton
        stroke(255, 0, 0);
        for(let j = 0; j < skeleton.length; j++) {
            line(
                width - skeleton[j][0].position.x, 
                skeleton[j][0].position.y,
                width - skeleton[j][1].position.x,
                skeleton[j][1].position.y
            );
        }

        // Calculate positions for images
        let specSize = eyeDistance * 2.5;
        let faceSize = eyeDistance * 3;
        let smokeSize = eyeDistance * 1.2;

        // Draw images with proper positioning and scaling
        imageMode(CENTER);
        
        // Draw face overlay
        image(
            actor_img, 
            width - noseX,
            noseY,
            faceSize,
            faceSize * 1.2
        );

        // Draw specs aligned with eyes
        image(
            specs,
            width - ((leyeX + reyeX) / 2),
            (leyeY + reyeY) / 2,
            specSize,
            specSize * 0.4
        );

        // Draw smoke near mouth
        image(
            smoke,
            width - noseX,
            noseY + eyeDistance * 1.6, // Position below nose
            smokeSize,
            smokeSize * 0.9
        );
    }
}

function modelLoaded() {
    console.log("Model has loaded");
}