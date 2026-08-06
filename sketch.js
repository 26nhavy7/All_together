
let state = "start";
let playerName;
let ballArray = [];
let gameStart;
let gameEnd;
let time;

function setup(){
    createCanvas(400,400);
    let newBall = new Ball(200,200,random(1,5),random(1,5));
    ballArray.push(newBall);
}

function draw(){
    background(0);

    if(state == "game"){
        for(let i = 0; i < ballArray.length; i++){
            fill(255,0,0);
            ellipse(ballArray[i].x,ballArray[i].y, 50, 50);
            ballArray[i].x += ballArray[i].xSpeed;
            ballArray[i].y += ballArray[i].ySpeed;

            if(ballArray[i].x > 375 || ballArray[i].x < 25){
                ballArray[i].xSpeed = -ballArray[i].xSpeed;
                ballArray[i].bounces++;
            }

            if(ballArray[i].y > 375 || ballArray[i].y < 25){
                ballArray[i].ySpeed = -ballArray[i].ySpeed;
                ballArray[i].bounces++;
            }

            if(ballArray[i].bounces > 10 && ballArray[i].hasCreatedBall == false){
                let newBall = new Ball(200,200,random(1,5),random(1,5));
                ballArray[i].hasCreatedBall = true;
                ballArray.push(newBall);
            }

            let distance = dist(mouseX,mouseY,ballArray[i].x,ballArray[i].y);
            if(distance < 35){
                state = "end";
                gameEnd = millis();
                time = Math.floor((gameEnd - gameStart)/1000)
                let record = {
                    NAME: playerName,
                    TIME: time
                };
                database.push(record);
            }
        }
        fill(0,255,0);
        ellipse(mouseX,mouseY,20,20);
    }


    if(state == "start"){
        fill(255);
        textAlign(CENTER);
        text("Enter a name then click to start!",200,200);
    }

    if(state == "end"){
        fill(255);
        textAlign(CENTER);
        text("Game Over",200,200);
        text("You survived for " + time + " seconds", 200, 260);
    }
}

function mouseClicked(){
    let inputField = document.querySelector("input").value;
    if(inputField != ""){
        state = "game";
        playerName = inputField;
        gameStart = millis();
    }
}

class Ball {
    constructor(x,y,xSpeed,ySpeed){
        this.x = x;
        this.y = y;
        this.xSpeed = xSpeed;
        this.ySpeed = ySpeed;
        this.bounces = 0;
        this.hasCreatedBall = false;
    }
}