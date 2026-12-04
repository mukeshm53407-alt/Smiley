# Ex07 Smiley Drawing using HTML5 Canvas
## Date:04-12-2026

## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
~~~

index.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drawing Studio</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header class="header">
        <div class="logo">🎨 Drawing Studio</div>
        <p>Create your imagination</p>
    </header>

    <main class="container">

        <section class="toolbar">

            <h2>Drawing Tools</h2>

            <div class="tool-group">
                <label>Select Shape</label>
                <select id="shape">
                    <option value="freehand">Freehand</option>
                    <option value="line">Line</option>
                    <option value="rectangle">Rectangle</option>
                    <option value="circle">Circle</option>
                    <option value="eraser">Eraser</option>
                </select>
            </div>

            <div class="tool-group">
                <label>Drawing Color</label>
                <input type="color" id="color" value="#7c3aed">
            </div>

            <div class="tool-group">
                <label>Line Width: <span id="widthValue">5</span>px</label>
                <input type="range" id="width"
                       min="1" max="30" value="5">
            </div>

            <div class="button-group">
                <button id="clear" class="clear-btn">
                    Clear Canvas
                </button>

                <button id="download" class="download-btn">
                    Download Drawing
                </button>
            </div>

        </section>

        <section class="drawing-area">
            <div class="canvas-header">
                <h2>My Canvas</h2>
                <span>Start drawing below</span>
            </div>

            <canvas id="canvas" width="1200" height="650"></canvas>
        </section>

    </main>

    <footer>
        <p>Drawing Studio | Created using HTML, CSS & JavaScript</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>


style.css


* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #0f1020;
    color: white;
    min-height: 100vh;
}

.header {
    text-align: center;
    padding: 25px;
    background: #191a30;
    border-bottom: 1px solid #343450;
}

.logo {
    font-size: 30px;
    font-weight: bold;
    color: #a78bfa;
}

.header p {
    color: #aaa;
    margin-top: 8px;
}

.container {
    display: grid;
    grid-template-columns: 260px 1fr;
    gap: 25px;
    padding: 30px;
}

.toolbar, .drawing-area {
    background: #1b1c32;
    padding: 22px;
    border-radius: 15px;
    border: 1px solid #343450;
}

.toolbar h2, .canvas-header h2 {
    color: #c4b5fd;
    margin-bottom: 22px;
}

.tool-group {
    margin-bottom: 25px;
}

.tool-group label {
    display: block;
    margin-bottom: 10px;
    color: #ddd;
    font-weight: bold;
}

select {
    width: 100%;
    padding: 12px;
    border-radius: 8px;
    background: #292a43;
    color: white;
    border: 1px solid #555;
}

input[type="color"] {
    width: 100%;
    height: 45px;
    cursor: pointer;
    background: transparent;
    border: none;
}

input[type="range"] {
    width: 100%;
    accent-color: #8b5cf6;
    cursor: pointer;
}

.button-group {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

button {
    padding: 13px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    transition: 0.3s;
}

button:hover {
    transform: translateY(-2px);
    opacity: 0.85;
}

.clear-btn {
    background: #dc3545;
    color: white;
}

.download-btn {
    background: #7c3aed;
    color: white;
}

.canvas-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

.canvas-header span {
    color: #aaa;
    margin-bottom: 20px;
}

canvas {
    display: block;
    width: 100%;
    height: auto;
    background: white;
    border-radius: 10px;
    cursor: crosshair;
    touch-action: none;
}

footer {
    text-align: center;
    padding: 20px;
    color: #888;
}

@media (max-width: 750px) {
    .container {
        grid-template-columns: 1fr;
        padding: 15px;
    }

    .canvas-header {
        display: block;
    }
}



script.js

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");
const widthValue = document.getElementById("widthValue");

const clearBtn = document.getElementById("clear");
const downloadBtn = document.getElementById("download");

let drawing = false;
let startX = 0;
let startY = 0;
let savedImage = null;

// White canvas background
ctx.fillStyle = "white";
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Get correct canvas coordinates
function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) *
            (canvas.width / rect.width),

        y: (e.clientY - rect.top) *
            (canvas.height / rect.height)
    };
}

// Set drawing styles
function setStyle() {
    ctx.lineWidth = width.value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = color.value;
    ctx.fillStyle = color.value;

    if (shape.value === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
    } else {
        ctx.globalCompositeOperation = "source-over";
    }
}

// Start drawing
canvas.addEventListener("pointerdown", function(e) {
    e.preventDefault();

    drawing = true;

    const pos = getPosition(e);

    startX = pos.x;
    startY = pos.y;

    savedImage = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

    canvas.setPointerCapture(e.pointerId);

    if (shape.value === "freehand" ||
        shape.value === "eraser") {

        setStyle();

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(startX + 0.1, startY + 0.1);
        ctx.stroke();
    }
});

// Draw shapes
function drawShape(x, y) {
    const selected = shape.value;

    ctx.beginPath();
    setStyle();

    if (selected === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();
    }

    else if (selected === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            x - startX,
            y - startY
        );
    }

    else if (selected === "circle") {
        const radius = Math.sqrt(
            Math.pow(x - startX, 2) +
            Math.pow(y - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// While drawing
canvas.addEventListener("pointermove", function(e) {
    if (!drawing) return;

    const pos = getPosition(e);

    if (shape.value === "freehand" ||
        shape.value === "eraser") {

        setStyle();

        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();

    } else {
        // Restore original canvas for shape preview
        ctx.putImageData(savedImage, 0, 0);
        drawShape(pos.x, pos.y);
    }
});

// Finish drawing
function stopDrawing(e) {
    if (!drawing) return;

    if (shape.value !== "freehand" &&
        shape.value !== "eraser") {

        const pos = getPosition(e);

        ctx.putImageData(savedImage, 0, 0);
        drawShape(pos.x, pos.y);
    }

    drawing = false;
    savedImage = null;
    ctx.globalCompositeOperation = "source-over";
    ctx.beginPath();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

// Change line width
width.addEventListener("input", function() {
    widthValue.textContent = width.value;
});

// Clear canvas
clearBtn.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// Download drawing
downloadBtn.addEventListener("click", function() {
    const link = document.createElement("a");

    link.download = "my-drawing.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
});

~~~

## OUTPUT
![alt text](<Screenshot 2026-12-04 153045.png>)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
