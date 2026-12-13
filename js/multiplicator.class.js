class Sprite {
    constructor(
        pType,
        pSrc,
        pX = 0,
        pY = 0,
        pSpeed = 0,
        pVisible = true,
        pName = "",
        pEnergy = "",
    ) {
        this.type = pType;
        if (pSrc != "") {
            this.img = new Image();
            this.img.src = pSrc;
        }
        this.x = pX;
        this.y = pY;
        this.speed = pSpeed;
        this.vx = 1;
        this.vy = 1;
        this.visible = pVisible;
        this.name = pName;
        this.energy = pEnergy;
        this.bonus = false;
        this.changeDirection = 0;
        this.spriteSheet = false;
        this.sprite = {
            posX: 0,
            posY: 0,
            sizeX: 0,
            sizeY: 0,
        };
        this.currentFrame = 0;
        this.currentFrameInAnimation = 0;
        this.currentAnimation = null;
        this.frameTimer = 0;
        this.lstAnimations = [];
    }

    SetSpriteSheet(pPosX, pPosY, pSizeX, pSizeY) {
        this.spriteSheet = true;
        this.sprite.posX = pPosX;
        this.sprite.posY = pPosY;
        this.sprite.sizeX = pSizeX;
        this.sprite.sizeY = pSizeY;
    }

    AddAnimation(pName, pFrames, pSpeed, pLoop = true) {
        let animation = {
            name: pName,
            frames: pFrames,
            speed: pSpeed,
            loop: pLoop,
            end: false,
        };
        this.lstAnimations.push(animation);
    }

    StartAnimation(pName) {
        if (this.currentAnimation != null) {
            if (this.currentAnimation.name == pName) {
                return;
            }
        }
        this.lstAnimations.forEach((animation) => {
            if (animation.name == pName) {
                this.currentAnimation = animation;
                this.currentFrameInAnimation = 0;
                this.currentFrame =
                    this.currentAnimation.frames[this.currentFrameInAnimation];
                this.currentAnimation.end = false;
            }
        });
    }

    Update(pDt) {
        if (this.currentAnimation != null) {
            this.frameTimer += pDt;
            if (this.frameTimer >= this.currentAnimation.speed) {
                this.frameTimer = 0;
                this.currentFrameInAnimation++;
                if (
                    this.currentFrameInAnimation >
                    this.currentAnimation.frames.length - 1
                ) {
                    if (this.currentAnimation.loop) {
                        this.currentFrameInAnimation = 0;
                    } else {
                        this.currentFrameInAnimation =
                            this.currentAnimation.frames.length - 1;
                        this.currentAnimation.end = true;
                    }
                }
                this.currentFrame =
                    this.currentAnimation.frames[this.currentFrameInAnimation];
            }
        }
    }

    // Draw the sprite on the canvas
    Draw(pCtx) {
        if (!this.spriteSheet) {
            pCtx.drawImage(this.img, this.x, this.y);
            if (this.type == "bgm") {
                pCtx.drawImage(
                    this.img,
                    this.x + screenWidth / scaleMul,
                    this.y,
                ); // screenWidth = offset for the 2nd background image
            }
            if (this.type == "bgm2") {
                pCtx.drawImage(this.img, this.x + 2560 / scaleMul, this.y); // screenWidth = offset for the 2nd background image
            }
        } else {
            pCtx.drawImage(
                spriteSheet,
                this.sprite.posX,
                this.sprite.posY + this.sprite.sizeY * this.currentFrame,
                this.sprite.sizeX,
                this.sprite.sizeY,
                this.x,
                this.y,
                this.sprite.sizeX,
                this.sprite.sizeY,
            );
        }
    }

    // Check whether the sprite has left the screen
    OutOfScreen(pWidth, pHeight) {
        if (
            this.x < 0 - spriteSize ||
            this.y < 0 - spriteSize ||
            this.x > pWidth / scaleMul ||
            this.y > pHeight / scaleMul
        ) {
            // "- spriteSize" so it is only removed once it has fully left the screen
            return true;
        } else {
            return false;
        }
    }
}

class Particles {
    constructor(pX, pY) {
        this.x = pX;
        this.y = pY;
        this.life = Random(500, 1000) / 2000;
        let angle = Math.random() * (2 * Math.PI);
        this.vx = (Random(30, 500) / 100) * Math.cos(angle);
        this.vy = (Random(30, 500) / 100) * Math.sin(angle);
        this.size = Random(1, 3);
        this.greenChannel = Random(0, 255);
        this.color = "rgba(255," + this.greenChannel + ", 0, 1)";
    }

    Update(dt) {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= dt;
    }

    Draw(pCtx) {
        DrawRectangle(pCtx, this.x, this.y, this.size, this.size, this.color);
        pCtx.globalAlpha = 1;
    }
}

class ParticlesEmitter {
    constructor(pX, pY) {
        this.lstParticles = [];
        this.x = pX;
        this.y = pY;
    }

    Add() {
        let p = new Particles(this.x + Random(-5, 5), this.y + Random(-5, 5));
        this.lstParticles.push(p);
    }

    Update(dt) {
        for (let index = this.lstParticles.length - 1; index >= 0; index--) {
            let p = this.lstParticles[index];
            p.Update(dt);
            if (p.life <= 0) {
                this.lstParticles.splice(index, 1);
            }
        }
    }

    Draw(pCtx) {
        this.lstParticles.forEach((p) => {
            p.Draw(pCtx);
        });
    }
}

class Message {
    constructor(
        pText = "",
        pX = 0,
        pY = 0,
        pSize = 0,
        pColor = "",
        pTimer = 20,
    ) {
        this.text = pText;
        this.x = pX;
        this.y = pY;
        this.size = pSize;
        this.alpha = 1;
        this.color = pColor;
        this.timer = pTimer;
    }
}
