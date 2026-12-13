// Animation of the player's ship arriving in Multiplicator
function DrawCircle(pCtx, pX, pY, pR) {
    pCtx.beginPath();
    pCtx.strokeStyle = white;
    pCtx.arc(pX, pY, pR, 0, 2 * Math.PI);
    pCtx.fillStyle = white;
    pCtx.fill();
    pCtx.stroke();
}

function DrawRectangle(
    pCtx,
    pX,
    pY,
    pWidth,
    pHeight,
    pColor = "rgba(255, 255, 255, 1)",
) {
    pCtx.beginPath();
    ((pCtx.strokeStyle = pColor), pCtx.rect(pX, pY, pWidth, pHeight));
    pCtx.fillStyle = pColor;
    pCtx.fill();
    pCtx.stroke();
}

function AnimIntro(pDt) {
    if (anim.introState == 0) {
        player.x = -80;
        anim.introState++;
    }

    if (anim.introState == 1) {
        player.vx -= pDt;
        if (player.vx > 0) {
            player.x += player.vx * 5;
        } else {
            anim.introState++;
        }
    }

    if (anim.introState == 2) {
        player.vx += pDt;
        if (player.vx < 1) {
            player.x -= player.vx;
        } else {
            anim.introState++;
        }
    }

    if (anim.introState == 3) {
        player.vx -= pDt;
        if (player.vx > 0) {
            player.x -= player.vx;
        } else {
            anim.introState = 0;
            mulStateSub = "";
            mulState = "game";
        }
    }
}

// Load the color variables
function ColorUpdate() {
    white = "rgba(255, 255, 255, " + alpha.value + ")";
    green = "rgba(67, 176, 0, " + alpha.value + ")";
    red = "rgba(255, 0, 0, " + alpha.value + ")";
    orange = "rgba(255, 165, 0, " + alpha.value + ")";
    yellow = "rgba(255, 255, 0, " + alpha.value + ")";
    blue = "rgba(0, 131, 255, " + alpha.value + ")";
}

// Reset the player's inertia in Multiplicator
function ResetInertia() {
    keyUpInertia = false;
    keyRightInertia = false;
    keyDownInertia = false;
    keyLeftInertia = false;
    player.vx = 1;
    player.vy = 1;
}

// After a wrong answer to the multiplication in Multiplicator
function MulWrong() {
    nbLives--;
    displayResult = true;
    mulWin = false;
    resultToDisplay = mul.Result;
    GenerateMul();
}

// After a correct answer to the multiplication in Multiplicator
function MulRight() {
    mulNbPoints += 10000;
    displayResult = true;
    mulWin = true;
    resultToDisplay = mul.Result;
    GenerateMul();
}

// Display the result of the multiplication in Multiplicator
function DisplayResult(pCtx, pResult, pWin) {
    pCtx.font = "normal 50px MyFont";
    if (pWin) {
        pCtx.fillStyle = green;
    } else {
        pCtx.fillStyle = red;
    }
    pCtx.fillText(pResult, 270, 220);
}

// Display a message
function ShowMessage(
    pCtx,
    pText,
    pX,
    pY,
    pSize = 26,
    pColor = "rgba(255, 255, 255, 1"),
) {
    pCtx.font = "normal " + pSize + "px MyFont";
    pCtx.fillStyle = pColor;
    pCtx.fillText(pText, pX, pY);
}

// Generate the multiplication in Multiplicator
function GenerateMul() {
    mul.Number1 = Random(2, 10);
    mul.Number2 = Random(2, 10);
    mul.Result = mul.Number1 * mul.Number2;
    mul.ResultPlayer = 0;
    currentMul = mul;
}

// Handle player-enemy collisions in Multiplicator
function CheckCollision(x1, y1, w1, h1, x2, y2, w2, h2) {
    return x1 < x2 + w2 && x2 < x1 + w1 && y1 < y2 + h2 && y2 < y1 + h1;
}

// Generate a random number
function Random(pMin, pMax) {
    let min = Math.ceil(pMin);
    let max = Math.floor(pMax);
    return Math.floor(Math.random() * (max - min)) + min;
}

// For pixel art
function EnablePixelArt() {
    ctx.imageSmoothingEnabled = false; // Disable smoothing (Chrome)
    ctx.msImageSmoothingEnabled = false; // Disable smoothing (Edge)
    ctx.webkitImageSmoothingEnabled = false; // Disable smoothing (WebKit)
    ctx.mozkitImageSmoothingEnabled = false; // Disable smoothing (Mozilla)
}

// Display debug info
function ShowInfos(pDt) {
    ctx.font = "normal 16px Arial";
    ctx.fillStyle = green;
    ctx.fillText(Math.floor(fps) + " fps", 580, 30);
    ctx.fillText(
        "Nb de sprites : " + (lstShoots.length + lstEnemies.length),
        508,
        50,
    );
    ctx.fillText(pDt + " dt", 434, 70);
}

// The next two functions improve the canvas rendering
function Render() {
    let dimensions = GetObjectFitSize(
        true,
        canvas.clientWidth,
        canvas.clientHeight,
        canvas.width,
        canvas.height,
    );
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;

    let ratio = Math.min(
        canvas.clientWidth / screenWidth,
        canvas.clientHeight / screenHeight,
    );

    ctx.scale(ratio * dpr * scale, ratio * dpr * scale); //adjust this!
}

// adapted from: https://www.npmjs.com/package/intrinsic-scale
function GetObjectFitSize(
    contains /* true = contain, false = cover */,
    containerWidth,
    containerHeight,
    width,
    height,
) {
    var doRatio = width / height;
    var cRatio = containerWidth / containerHeight;
    var targetWidth = 0;
    var targetHeight = 0;
    var test = contains ? doRatio > cRatio : doRatio < cRatio;

    if (test) {
        targetWidth = containerWidth;
        targetHeight = targetWidth / doRatio;
    } else {
        targetHeight = containerHeight;
        targetWidth = targetHeight * doRatio;
    }

    return {
        width: targetWidth,
        height: targetHeight,
        x: (containerWidth - targetWidth) / 2,
        y: (containerHeight - targetHeight) / 2,
    };
}
