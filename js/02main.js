let state = "multiplicator";
let myGreen = "rgba(67, 176, 0, 255)";

function Load() {
    // Handle the keyboard
    document.addEventListener("keydown", KeyPressed, false);
    document.addEventListener("keyup", KeyReleased, false);

    if (state == "terminal") TerminalLoad();
    if (state == "hangman") HangmanLoad();
    if (state == "multiplicator") MultiplicatorLoad();
}

function Update(pDt) {
    if (state == "terminal") TerminalUpdate(pDt);
    if (state == "hangman") HangmanUpdate(pDt);
    if (state == "multiplicator") MultiplicatorUpdate(pDt);
}

function Draw(pCtx) {
    pCtx.save(); // Save the default canvas state
    if (state == "terminal") TerminalDraw(pCtx);
    if (state == "hangman") HangmanDraw(pCtx);
    if (state == "multiplicator") MultiplicatorDraw(pCtx);

    pCtx.restore(); // Restore the default canvas state
}

function KeyPressed(t) {
    t.preventDefault(); // Prevent the key's default behavior so the action isn't sent to the HTML page

    // Track whether a key is being held down
    if (t.code == "ArrowUp") keyUp = true;
    if (t.code == "ArrowRight") keyRight = true;
    if (t.code == "ArrowDown") keyDown = true;
    if (t.code == "ArrowLeft") keyLeft = true;
    if (t.code == "Space") keySpace = true;
    if (t.code == "Enter") keyEnter = true;

    if (state == "terminal") TerminalKeyPressed(t);
    if (state == "hangman") HangmanKeyPressed(t);
    if (state == "multiplicator") MultiplicatorKeyPressed(t);
}

function KeyReleased(t) {
    t.preventDefault(); // Prevent the key's default behavior so the action isn't sent to the HTML page

    // Track whether a key is being held down
    if (t.code == "ArrowUp") keyUp = false;
    if (t.code == "ArrowRight") keyRight = false;
    if (t.code == "ArrowDown") keyDown = false;
    if (t.code == "ArrowLeft") keyLeft = false;
    if (t.code == "Space") keySpace = false;
    if (t.code == "Enter") keyEnter = false;

    if (state == "multiplicator") MultiplicatorKeyReleased(t);
}
