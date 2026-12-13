// Variable declarations
let mulState = "";
let mulStateSub = "";
let spriteSize = 32;
let shootSizeX = 16;
let shootSizeY = 3;
let collisionOffset = 16;
let nbLives = "";
let lstShoots = [];
let enemy = "";
let lstEnemies = [];
let nbEnemiesMax = 5;
let mulNbPoints = "";
let pointsDisplay = "";
let keyUp = false;
let keyRight = false;
let keyDown = false;
let keyLeft = false;
let keyUpInertia = false;
let keyRightInertia = false;
let keyDownInertia = false;
let keyLeftInertia = false;
let keySpace = false;
let keyEnter = false;
let scaleMul = 1;
let displayResult = false;
let resultToDisplay = 0;
let mulWin = false;
let mulFirstGame = true;
let directionEnemy = 0;
let enemyHit;
let lstEnemyHits = [];
let explosion;
let lstExplosions = [];
let explosionPart;
let lstExplosionsPart = [];
let lstMulToRevise;
let weapon;
let coeffEnemySpeed = 1;
let nbPointsSup = 0;
let msg;
let lstMessages = [];
let speedCoef = 0;
let shootTimer = 0;
let mulMusicMain = "";
let mulSndGame = "";
let mulSndPause = "";
let mulSndShoot = "";
let mulSndShootDouble = "";
let mulSndExplosion = "";
let mulSndEnd = "";
let mulSndBonusEnergy = "";
let mulSndBonusPoints = "";
let mulSndBonusWeapon = "";
let mulSndHitPlayer = "";

// Object declarations
let player = "",
    bg0 = "",
    bg01 = "",
    bg1 = "",
    bg2 = "",
    title = "";
let playerShoot;
let playerShoot2;
let mul = {
    Number1: 0,
    Number2: 0,
    Result: 0,
    ResultPlayer: 0,
};
let currentMul = {
    Number1: 0,
    Number2: 0,
    Result: 0,
    ResultPlayer: 0,
};
let alpha = {
    fadeIn: 0.025,
    fadeOut: 0.025,
    fadeOutExit: 0.1,
    value: 1,
};
let anim = {
    introState: 0,
    translationSpeedMenu: 20,
    translationSpeedPlayer: 2,
};
let spriteSheet;

// Color declarations
let white = "",
    green = "",
    red = "",
    orange = "",
    yellow = "",
    blue = "";

function MultiplicatorLoad() {
    if (mulFirstGame) {
        mulState = "menu";
    } else {
        mulState = "game";
    }

    alpha.value = 1;
    nbLives = 5;
    weapon = 1;
    mulNbPoints = 0;
    speedCoef = 0;
    lstEnemies = [];
    lstShoots = [];
    lstMulToRevise = [];
    EnablePixelArt();
    ResetInertia();

    // Handle the font
    let font = new FontFace(
        "MyFont",
        "url(./assets/fonts/Px437_Amstrad_PC.ttf)",
    );
    document.fonts.add(font);

    // Load the spritesheet
    spriteSheet = new Image();
    spriteSheet.src = "assets/images/mul_spritesheet.png";

    // Load the title and the backgrounds
    title = new Sprite("title", "assets/images/mul_title.png", 0, 30);
    bg0 = new Sprite("bg", "assets/images/mul_bg0.png", 0, 0);
    bg01 = new Sprite("bgm2", "assets/images/mul_bg01.png", 0, 0, 40);
    bg1 = new Sprite("bgm", "assets/images/mul_bg1.png", 0, 0, 20);
    bg2 = new Sprite("bgm", "assets/images/mul_bg2.png", 0, 0, 10);

    // Load the player
    player = new Sprite(
        "player",
        "",
        10,
        screenHeight / 2 - spriteSize / 2,
        2,
        true,
        "kurk",
        100,
    );
    player.SetSpriteSheet(320, 0, 32, 32);
    player.AddAnimation("playerIdle", [0, 1], 0.05, true);
    player.AddAnimation("playerHit", [0, 1, 2, 3, 4, 5], 0.05, false);
    player.StartAnimation("playerIdle");

    // Load the audio files
    mulMusicMain = document.createElement("audio");
    mulMusicMain.src = "assets/musics/Arcade Funk.mp3";
    mulMusicMain.loop = true;
    mulMusicMain.volume = 0.2;

    mulSndGame = document.createElement("audio");
    mulSndGame.src = "assets/sounds/game.wav";
    mulSndGame.loop = false;
    mulSndGame.volume = 0.2;

    mulSndPause = document.createElement("audio");
    mulSndPause.src = "assets/sounds/pause.wav";
    mulSndPause.loop = false;
    mulSndPause.volume = 0.5;

    mulSndShoot = document.createElement("audio");
    mulSndShoot.src = "assets/sounds/shoot.wav";
    mulSndShoot.loop = false;
    mulSndShoot.volume = 0.2;

    mulSndShootDouble = document.createElement("audio");
    mulSndShootDouble.src = "assets/sounds/shootDouble.wav";
    mulSndShootDouble.loop = false;
    mulSndShootDouble.volume = 0.2;

    mulSndExplosion = document.createElement("audio");
    mulSndExplosion.src = "assets/sounds/explosion.wav";
    mulSndExplosion.loop = false;
    mulSndExplosion.volume = 0.1;

    mulSndEnd = document.createElement("audio");
    mulSndEnd.src = "assets/sounds/end.wav";
    mulSndEnd.loop = false;
    mulSndEnd.volume = 0.5;

    mulSndBonusEnergy = document.createElement("audio");
    mulSndBonusEnergy.src = "assets/sounds/bonusEnergy.wav";
    mulSndBonusEnergy.loop = false;
    mulSndBonusEnergy.volume = 0.2;

    mulSndBonusPoints = document.createElement("audio");
    mulSndBonusPoints.src = "assets/sounds/bonusPoints.wav";
    mulSndBonusPoints.loop = false;
    mulSndBonusPoints.volume = 0.1;

    mulSndBonusWeapon = document.createElement("audio");
    mulSndBonusWeapon.src = "assets/sounds/bonusWeapon.wav";
    mulSndBonusWeapon.loop = false;
    mulSndBonusWeapon.volume = 0.4;

    mulSndHitPlayer = document.createElement("audio");
    mulSndHitPlayer.src = "assets/sounds/hitPlayer.wav";
    mulSndHitPlayer.loop = false;
    mulSndHitPlayer.volume = 0.3;

    GenerateMul();
}

function MultiplicatorUpdate(pDt) {
    ColorUpdate();

    if (mulState != "pause") {
        // Move the scrolling backgrounds (bgm)
        bg2.x -= bg2.speed * pDt;
        if (bg2.x <= 0 - screenWidth / scaleMul) {
            bg2.x = 0;
        }

        bg1.x -= bg1.speed * pDt;
        if (bg1.x <= 0 - screenWidth / scaleMul) {
            bg1.x = 0;
        }

        bg01.x -= bg01.speed * pDt;
        if (bg01.x <= 0 - 3200 / scaleMul) {
            bg01.x = 0;
        }
    }

    // Handle transitions
    if (mulStateSub == "exit menu") {
        alpha.value -= alpha.fadeOut;
        title.y -= title.vy;
        title.vy += anim.translationSpeedMenu * pDt;

        if (alpha.value <= 0) {
            mulStateSub = "intro";
        }
    }

    if (mulState == "game" && alpha.value < 1) {
        alpha.value += alpha.fadeIn;
    }

    // Handle the intro
    if (mulStateSub == "intro") {
        AnimIntro(pDt);
        player.Update(pDt);
    }

    if (mulState != "menu" && mulState != "pause") {
        // Ships get faster over time
        speedCoef += pDt;
        shootTimer -= pDt;

        // Player animation
        player.Update(pDt);
        if (
            player.currentAnimation.end &&
            player.currentAnimation.name == "playerHit"
        ) {
            player.SetSpriteSheet(320, 0, 32, 32);
            player.StartAnimation("playerIdle");
        }

        // Handle the shots
        if (lstShoots.length > 0) {
            for (let i = 0; i < lstShoots.length; i++) {
                if (lstShoots[i].type == "myShoot") {
                    lstShoots[i].x += lstShoots[i].speed * pDt;
                }
            }

            for (let j = lstShoots.length - 1; j >= 0; j--) {
                if (lstShoots[j].OutOfScreen(screenWidth, screenHeight)) {
                    lstShoots.splice(j, 1);
                }
            }
        }

        // Handle the enemies
        if (lstEnemies.length < nbEnemiesMax) {
            for (let i = lstEnemies.length; i < nbEnemiesMax; i++) {
                let enemyName = Random(0, 10); // From 0 to 9, since 10 is excluded
                if (enemyName != mul.Number1 && enemyName != mul.Number2) {
                    // No ship has a number equal to nb1 or nb2
                    let enemyPosX = Random(screenWidth, screenWidth * 2);
                    let enemyPosY = Random(
                        spriteSize,
                        screenHeight - spriteSize,
                    );
                    let enemySpeed = (250 - enemyName * 10) * coeffEnemySpeed;

                    enemy = new Sprite(
                        "enemy",
                        "",
                        enemyPosX,
                        enemyPosY,
                        enemySpeed + speedCoef,
                        false,
                        enemyName,
                        enemyName * 10,
                    );
                    if (enemyName == 0) {
                        // Handle bonuses
                        let diceBonus = Random(1, 6);
                        switch (diceBonus) {
                            case 1:
                                enemy.bonus = 0;
                                break;
                            case 2:
                            case 3:
                            case 4:
                            case 5:
                                if (player.energy < 100) {
                                    enemy.bonus = 1;
                                } else {
                                    enemy.bonus = 2;
                                }
                                break;
                            default:
                                break;
                        }
                        enemy.SetSpriteSheet(
                            0 + 32 * enemyName,
                            0 + 64 * enemy.bonus,
                            32,
                            32,
                        );
                    } else {
                        enemy.SetSpriteSheet(0 + 32 * enemyName, 0, 32, 32);
                    }
                    enemy.AddAnimation("enemyIdle", [0, 1], 0.05, true);
                    enemy.StartAnimation("enemyIdle");
                    lstEnemies.unshift(enemy);
                }
            }
        }

        // Move the enemies
        for (let i = 0; i < lstEnemies.length; i++) {
            lstEnemies[i].x -= lstEnemies[i].speed * pDt; // Horizontal movement

            let dice = Random(1, 100); // Vertical movement
            if (dice == 1) lstEnemies[i].changeDirection = Random(0, 3);
            switch (lstEnemies[i].changeDirection) {
                case 1:
                    lstEnemies[i].y += 20 * pDt;
                    break;
                case 2:
                    lstEnemies[i].y -= 20 * pDt;
                    break;
                default:
                    lstEnemies[i].y -= pDt;
            }

            if (lstEnemies[i].x < screenWidth) lstEnemies[i].visible = true;
            lstEnemies[i].Update(pDt);
        }

        // Enemies leaving the screen
        for (let j = lstEnemies.length - 1; j >= 0; j--) {
            if (lstEnemies[j].visible) {
                if (lstEnemies[j].OutOfScreen(screenWidth, screenHeight)) {
                    lstEnemies.splice(j, 1);
                }
            }
        }

        // Handle enemy hits
        if (lstEnemyHits.length >= 1) {
            for (let h = lstEnemyHits.length - 1; h >= 0; h--) {
                lstEnemyHits[h].frameTimer -= pDt;
                if (lstEnemyHits[h].frameTimer < 0) {
                    lstEnemyHits.splice(h, 1);
                }
            }
        }

        // Handle enemy explosions
        if (lstExplosions.length >= 1) {
            for (let ex = lstExplosions.length - 1; ex >= 0; ex--) {
                lstExplosions[ex].Update(pDt);
                if (lstExplosions[ex].currentAnimation.end == true) {
                    lstExplosions.splice(ex, 1);
                }
            }
        }

        // Handle explosion particles
        if (lstExplosionsPart.length >= 1) {
            for (let exp = lstExplosionsPart.length - 1; exp >= 0; exp--) {
                lstExplosionsPart[exp].Update(pDt);
            }
        }

        // Handle how long messages are displayed
        if (lstMessages.length > 0) {
            for (let m = lstMessages.length - 1; m >= 0; m--) {
                lstMessages[m].timer -= 60 * pDt;
                lstMessages[m].y -= 50 * pDt;
                if (lstMessages[m].timer < 0) lstMessages.splice(m, 1);
            }
        }
    }

    if (mulState == "game") {
        // Move the player
        if (keyUp && player.y > 0) {
            player.y -= player.speed;
            ResetInertia();
        }

        if (keyUpInertia && player.y > 0 && player.vy > 0) {
            player.vy -= pDt;
            player.y -= player.vy;
        }

        if (keyRight && player.x < screenWidth / scaleMul - spriteSize) {
            player.x += player.speed;
            ResetInertia();
        }

        if (
            keyRightInertia &&
            player.x < screenWidth / scaleMul - spriteSize &&
            player.vx > 0
        ) {
            player.vx -= pDt;
            player.x += player.vx;
        }

        if (keyDown && player.y < screenHeight / scaleMul - spriteSize) {
            player.y += player.speed;
            ResetInertia();
        }

        if (
            keyDownInertia &&
            player.y < screenHeight / scaleMul - spriteSize &&
            player.vy > 0
        ) {
            player.vy -= pDt;
            player.y += player.vy;
        }

        if (keyLeft && player.x > 0) {
            player.x -= player.speed;
            ResetInertia();
        }

        if (keyLeftInertia && player.x > 0 && player.vx > 0) {
            player.vx -= pDt;
            player.x -= player.vx;
        }

        // Handle collisions (player with enemies)
        for (let e = lstEnemies.length - 1; e >= 0; e--) {
            if (
                CheckCollision(
                    player.x,
                    player.y,
                    spriteSize,
                    spriteSize,
                    lstEnemies[e].x,
                    lstEnemies[e].y,
                    spriteSize,
                    spriteSize,
                )
            ) {
                weapon = 1;
                player.energy -= 10;
                if (player.energy == 0) {
                    nbLives--;
                    player.energy = 100;
                }

                // Trigger the hit effect on the player
                player.SetSpriteSheet(320, 64, 32, 32);
                player.StartAnimation("playerHit");

                // Trigger the enemy's explosion
                explosion = new Sprite(
                    "explosion",
                    "",
                    lstEnemies[e].x - 16,
                    lstEnemies[e].y - 16,
                );
                explosion.SetSpriteSheet(384, 0, 64, 64);
                explosion.AddAnimation(
                    "explosion",
                    [0, 1, 2, 3, 4, 5],
                    0.08,
                    false,
                );
                explosion.StartAnimation("explosion");
                lstExplosions.push(explosion);

                mulSndExplosion.currentTime = 0;
                mulSndHitPlayer.play();

                // Trigger the explosion particles
                explosionPart = new ParticlesEmitter(
                    lstEnemies[e].x + 16,
                    lstEnemies[e].y + 16,
                );
                let nbPart = Random(20, 30);
                for (n = 0; n < nbPart; n++) {
                    explosionPart.Add();
                }
                lstExplosionsPart.push(explosionPart);

                lstEnemies.splice(e, 1);
            }
        }

        // Handle collisions (player's shot with an enemy)
        if (lstShoots.length >= 1) {
            for (let s = lstShoots.length - 1; s >= 0; s--) {
                for (let e = lstEnemies.length - 1; e >= 0; e--) {
                    if (
                        CheckCollision(
                            lstShoots[s].x,
                            lstShoots[s].y,
                            shootSizeX,
                            shootSizeY,
                            lstEnemies[e].x + collisionOffset,
                            lstEnemies[e].y,
                            spriteSize - collisionOffset,
                            spriteSize,
                        )
                    ) {
                        lstEnemies[e].energy -= 20; // Enemy loses energy when hit by a player shot

                        if (lstEnemies[e].energy <= 0) {
                            // Remove the enemy and add the points when it has no energy left

                            msg = new Message();
                            msg.x = lstEnemies[e].x;
                            msg.y = lstEnemies[e].y;
                            msg.size = 10;
                            msg.color = white;

                            mul.ResultPlayer += lstEnemies[e].name; // Add to the player's result
                            if (lstEnemies[e].name != 0) {
                                // Add to the points total
                                explosion = new Sprite(
                                    "explosion",
                                    "",
                                    lstEnemies[e].x - 16,
                                    lstEnemies[e].y - 16,
                                );
                                explosion.SetSpriteSheet(512, 0, 64, 64);
                                explosion.AddAnimation(
                                    "explosion",
                                    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
                                    0.05,
                                    false,
                                );
                                explosion.StartAnimation("explosion");

                                mulSndExplosion.currentTime = 0;
                                mulSndExplosion.play();

                                nbPointsSup = lstEnemies[e].name * 100;
                                mulNbPoints += nbPointsSup;
                                msg.text = "+" + nbPointsSup;
                            } else {
                                explosion = new Sprite(
                                    "explosion",
                                    "",
                                    lstEnemies[e].x - 16,
                                    lstEnemies[e].y - 16,
                                );
                                explosion.SetSpriteSheet(448, 0, 64, 64);
                                explosion.AddAnimation(
                                    "explosion",
                                    [0, 1, 2, 3, 4, 5],
                                    0.05,
                                    false,
                                );
                                explosion.StartAnimation("explosion");

                                mulSndExplosion.currentTime = 0;
                                mulSndExplosion.play();

                                // Handle bonuses
                                switch (lstEnemies[e].bonus) {
                                    case 0:
                                        weapon = 2;
                                        msg.text = "dual-laser";
                                        mulNbPoints += 500;
                                        msg.color = blue;
                                        mulSndBonusWeapon.play();
                                        break;
                                    case 1:
                                        if (player.energy < 100)
                                            player.energy += 10;
                                        msg.text = "+energy";
                                        mulNbPoints += 500;
                                        msg.color = green;
                                        mulSndBonusEnergy.play();
                                        break;
                                    case 2:
                                        nbPointsSup = 2000;
                                        mulNbPoints += nbPointsSup;
                                        msg.text = "+" + nbPointsSup;
                                        msg.color = yellow;
                                        mulSndBonusPoints.play();
                                        break;
                                    default:
                                        break;
                                }
                            }

                            lstExplosions.push(explosion);
                            lstMessages.push(msg);

                            if (mul.ResultPlayer > mul.Result) {
                                let mulToRevise =
                                    currentMul.Number1 +
                                    " x " +
                                    currentMul.Number2 +
                                    " = " +
                                    currentMul.Result;
                                lstMulToRevise.push(mulToRevise);
                                MulWrong();
                            } else if (mul.ResultPlayer == mul.Result) {
                                MulRight();
                            }

                            // Trigger the explosion particles
                            explosionPart = new ParticlesEmitter(
                                lstEnemies[e].x + 16,
                                lstEnemies[e].y + 16,
                            );
                            let nbPart = Random(20, 30);
                            for (n = 0; n < nbPart; n++) {
                                explosionPart.Add();
                            }
                            lstExplosionsPart.push(explosionPart);

                            lstEnemies.splice(e, 1);
                        }

                        // Trigger the enemy hit effect
                        enemyHit = new Sprite(
                            "enemyHit",
                            "",
                            lstShoots[s].x,
                            lstShoots[s].y - 8,
                        ); // -8 offsets by half the size of the hit sprite
                        enemyHit.SetSpriteSheet(368, 0, 16, 16);
                        enemyHit.frameTimer = 0.05;
                        lstEnemyHits.push(enemyHit);

                        lstShoots.splice(s, 1);
                        break;
                    }
                }
            }
        }

        // Player explosion at the end of the game
        if (nbLives <= 0) {
            // Trigger the player's explosion
            explosion = new Sprite(
                "explosion",
                "",
                player.x - 16,
                player.y - 16,
            );
            explosion.SetSpriteSheet(512, 0, 64, 64);
            explosion.AddAnimation(
                "explosion",
                [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
                0.05,
                false,
            );
            explosion.StartAnimation("explosion");
            lstExplosions.push(explosion);

            // Trigger the explosion particles
            explosionPart = new ParticlesEmitter(player.x + 16, player.y + 16);
            let nbPart = Random(20, 30);
            for (n = 0; n < nbPart; n++) {
                explosionPart.Add();
            }
            lstExplosionsPart.push(explosionPart);

            mulSndEnd.play();
        }
    }

    // Handle the end of the game
    if (nbLives == 0) {
        mulState = "game over";
    }

    if (mulStateSub == "exit game") {
        ctx.globalAlpha -= alpha.fadeOutExit;

        if (ctx.globalAlpha <= 0.1) {
            ctx.globalAlpha = 1;
            state = "terminal";
            mulStateSub = "";
            Load();
        }
    }
}

function MultiplicatorDraw(pCtx) {
    pCtx.scale(scaleMul, scaleMul);

    bg0.Draw(pCtx); // Draw bg0
    bg1.Draw(pCtx); // Draw bg1
    bg2.Draw(pCtx); // Draw bg2
    bg01.Draw(pCtx); // Draw bg01

    if (
        (mulState == "menu" || mulStateSub == "exit menu") &&
        mulStateSub != "intro"
    ) {
        title.Draw(pCtx); // Draw the title
        pCtx.fillStyle = white;
        pCtx.font = "normal 12px MyFont";
        pCtx.fillText("Press SPACE to start", 200, 320);
    }

    if (mulState != "menu") {
        // Draw the shots
        if (lstShoots.length > 0) {
            for (let i = 0; i < lstShoots.length; i++) {
                lstShoots[i].Draw(pCtx);
            }
        }
    }

    if (mulState == "game" || mulStateSub == "intro" || mulState == "pause")
        player.Draw(pCtx); // Draw the player

    if (mulState != "menu") {
        // Draw the enemies
        if (lstEnemies.length > 0) {
            for (let i = 0; i < lstEnemies.length; i++) {
                lstEnemies[i].Draw(pCtx);
            }
        }

        // Draw the enemy hits
        if (lstEnemyHits.length > 0) {
            for (let i = 0; i < lstEnemyHits.length; i++) {
                lstEnemyHits[i].Draw(pCtx);
            }
        }

        // Draw the enemy explosions
        if (lstExplosions.length > 0) {
            for (let i = 0; i < lstExplosions.length; i++) {
                lstExplosions[i].Draw(pCtx);
            }
        }

        // Draw the explosion messages
        if (lstMessages.length > 0) {
            for (let i = 0; i < lstMessages.length; i++) {
                ShowMessage(
                    pCtx,
                    lstMessages[i].text,
                    lstMessages[i].x,
                    lstMessages[i].y,
                    lstMessages[i].size,
                    lstMessages[i].color,
                );
            }
        }

        // Draw the enemy explosion particles
        if (lstExplosionsPart.length > 0) {
            for (let i = 0; i < lstExplosionsPart.length; i++) {
                lstExplosionsPart[i].Draw(pCtx);
            }
        }
    }

    // Draw the interface
    pCtx.beginPath();

    if (mulState != "menu" && mulState != "game over") {
        pCtx.strokeStyle = white;
        pCtx.fillStyle = white;
        pCtx.lineWidth = "2";
        pCtx.font = "normal 12px MyFont";
        pCtx.fillText("Energy", 5, 17);
        pCtx.rect(80, 5, 150, 15);
        pCtx.fillText("Lives " + nbLives, 5, 40);
        pointsDisplay = mulNbPoints.toString();
        pCtx.fillText("Points " + pointsDisplay.padStart(7, "0"), 470, 17);

        if (player.energy >= 50) {
            // Energy bar color
            pCtx.fillStyle = green;
        } else if (player.energy < 50 && player.energy >= 30) {
            pCtx.fillStyle = orange;
        } else {
            pCtx.fillStyle = red;
        }

        pCtx.fillRect(80, 5, 150 * (player.energy / 100), 15);
    }

    if (mulState == "game") {
        pCtx.font = "normal 26px MyFont";
        pCtx.fillStyle = white;
        pCtx.fillText(mul.Number1 + " x " + mul.Number2 + " = ", 200, 380);
        if (mul.ResultPlayer <= mul.Result * 0.25) {
            // Player result color
            pCtx.fillStyle = red;
        } else if (
            mul.ResultPlayer > mul.Result * 0.25 &&
            mul.ResultPlayer <= mul.Result * 0.75
        ) {
            pCtx.fillStyle = orange;
        } else if (
            mul.ResultPlayer > mul.Result * 0.75 &&
            mul.ResultPlayer < mul.Result
        ) {
            pCtx.fillStyle = yellow;
        } else if (mul.ResultPlayer == mul.Result) {
            pCtx.fillStyle = green;
        }
        pCtx.fillText(mul.ResultPlayer, 415, 380);
    }

    if (mulState == "game over" && !displayResult) {
        let nbMulToRivise = 0;
        ShowMessage(pCtx, "GAME OVER", 205, 90);
        ShowMessage(pCtx, "YOUR SCORE : " + pointsDisplay, 130, 130, 22);
        ShowMessage(pCtx, "Remember to brush up :", 185, 200, 12);
        lstMulToRevise.forEach((mul) => {
            ShowMessage(pCtx, mul, 260, 230 + 18 * nbMulToRivise, 12);
            nbMulToRivise++;
        });
        ShowMessage(pCtx, "Try again ? (y/n)", 220, 380, 12);
    }

    if (displayResult) {
        // Display the result of the multiplication
        if (mulWin) {
            DisplayResult(pCtx, resultToDisplay, true);
        } else {
            DisplayResult(pCtx, resultToDisplay, false);
        }
        setTimeout(() => {
            displayResult = false;
        }, 1000);
    }

    if (mulState == "pause") {
        ShowMessage(pCtx, "PAUSE", 255, 210);
    }

    pCtx.stroke();
}

function MultiplicatorKeyPressed(t) {
    // Handle the space key
    if (keySpace && mulState == "game" && shootTimer < 0) {
        if (weapon == 1) {
            playerShoot = new Sprite(
                "myShoot",
                "",
                player.x + 20,
                player.y + 17,
                500,
            ); // +XX = offset so the shot comes out of the ship's center
            playerShoot.SetSpriteSheet(352, 0, 16, 3);
            lstShoots.push(playerShoot);

            mulSndShoot.currentTime = 0;
            mulSndShoot.play();
            shootTimer = 0.1;
        } else {
            playerShoot = new Sprite(
                "myShoot",
                "",
                player.x,
                player.y - 0,
                500,
            ); // +XX = offset so the shot comes out of the ship's center
            playerShoot.SetSpriteSheet(352, 3, 16, 3);
            lstShoots.push(playerShoot);
            playerShoot2 = new Sprite(
                "myShoot",
                "",
                player.x,
                player.y + 28,
                500,
            ); // +XX = offset so the shot comes out of the ship's center
            playerShoot2.SetSpriteSheet(352, 3, 16, 3);
            lstShoots.push(playerShoot2);

            mulSndShootDouble.currentTime = 0;
            mulSndShootDouble.play();
            shootTimer = 0.1;
        }
    }

    if (mulState == "game over") {
        if (t.key == "n") {
            mulStateSub = "exit game";
            mulMusicMain.pause();
            mulMusicMain.currentTime = 0;
        } else if (t.key == "y") {
            mulFirstGame = false;
            Load();
        }
    }

    if (keySpace && mulState == "menu") {
        mulStateSub = "exit menu";
        mulMusicMain.play();
        mulSndGame.play();
    }

    if (keyEnter && mulState == "game") {
        mulState = "pause";
        mulMusicMain.pause();
        mulSndPause.play();
    } else if (keyEnter && mulState == "pause") {
        mulState = "game";
        mulMusicMain.play();
        mulSndGame.play();
    }
}

function MultiplicatorKeyReleased(t) {
    // Handle the release of a direction key (for the ship's inertia)
    if (t.code == "ArrowUp") keyUpInertia = true;
    if (t.code == "ArrowRight") keyRightInertia = true;
    if (t.code == "ArrowDown") keyDownInertia = true;
    if (t.code == "ArrowLeft") keyLeftInertia = true;
}
