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