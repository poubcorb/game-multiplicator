// Handle the canvas of the index.html page
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
let screenWidth = canvas.width;
let screenHeight = canvas.height;

let lastUpdate = 0; // Variable used to handle DeltaTime
let fps = 0; // Variable used to display the FPS

Load();
requestAnimationFrame(Run); // Function that makes animations smoother

// Game loop
function Run(time) {
    requestAnimationFrame(Run);

    // Handle DeltaTime and FPS
    let dt = (time - lastUpdate) / 1000;
    if (dt < 1 / 100 - 0.001) {
        // 100 = 100 FPS or less (depending on the screen's refresh rate)
        return;
    }
    lastUpdate = time;
    fps = 1 / dt;

    Update(dt);
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the screen
    Draw(ctx);
}
