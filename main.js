// Casino by Andreas

//Prepare our Canvas
let cnv = document.getElementById("my-canvas");
cnv.width = 1405;
cnv.height = 765;
let ctx = cnv.getContext("2d");

//Set variables

//Movement vars
let rightKeyPressed = false;
let downKeyPressed = false;
let upKeyPressed = false;
let leftKeyPressed = false;
let eKeyPressed = false;
let leftFoot = true;

//Img vars
let direction = "front";
let movement = "still";
let gambler = false;

//Money vars
let wallet = 1000;
let spent = 0;
let gained = 0;

//Location vars
let chips = false;
let diceChair = false;
let plinkoChair = false;
let jackChair = false;

//Game vars
let diceGame = false;
let plinkoGame = false;
let blackjack = false;
let winning = false;
let losing = false;


// Create img elements and set their source:
let backgroundImg = document.createElement("img");
backgroundImg.src = "img/casino.jpg";
let gamblerImg = document.createElement("img");
gamblerImg.src = "img/images.jpg"

// Preload all character sprites into an object
let spriteNames = [
  "front-still", "back-still", "left-still", "right-still",
  "front-move-left", "front-move-right",
  "back-move-left", "back-move-right",
  "left-move-left", "left-move-right",
  "right-move-left", "right-move-right"
];

let charSprites = {};
for (let i = 0; i < spriteNames.length; i++) {
  let name = spriteNames[i];
  let img = document.createElement("img");
  img.src = `img/char-${name}.png`;
  charSprites[name] = img;
}

//Create class for character
class char {
  constructor() {
    this.x = 684;
    this.y = 700;
    this.w = 40;
    this.h = 45;
  }

  //Methods

  //Move the character
  move() {
    if (rightKeyPressed == true) {
      this.x += 3;
    } else if (leftKeyPressed == true) {
      this.x -= 3;
    }

   if (upKeyPressed ==  true) {
      this.y -= 3;
    } else if (downKeyPressed ==  true) {
      this.y += 3;
    }

  }

  //Draw the character with the right preloaded image
  drawing() {
     movement = charImgsMove();
    direction = charImgsDirection(direction);
    let spriteKey = "";

    //make the spriteKey based on current movement and direction
    if (movement ==  "still") {
    spriteKey = `${direction}-still`;
    } else { 
      spriteKey = `${direction}-move-${footSwap()}`;
    }
    // Draw the preloaded image
    //Use spriteKey to find and use the right image source from charSprites
    if (charSprites[spriteKey].complete == true) {
      ctx.drawImage(charSprites[spriteKey], this.x, this.y, this.w, this.h);
    }
  }

  //Have text pop up if character is by a chair or chips
  alert() {

    //Dice chair
  if ((this.x <= 1000 && this.x >= 920 && this.y >= 400 && this.y <= 480) || (this.x <= 1000 && this.x >= 920 && this.y >= 140 && this.y <= 220) || (this.x <= 1265 && this.x >= 1185 && this.y >= 140 && this.y <= 220) || (this.x <= 1265 && this.x >= 1185 && this.y >= 400 && this.y <= 480)) {
    ctx.font = "20px Arial";
    ctx.fillStyle = "rgb(230, 230, 230)";
    ctx.fillText("Press E To Interact", this.x - 50, this.y + 65);
    diceChair = true;
  } else {
    diceChair = false;
  } 

  //Plinko chair
  if (this.x >= 560 && this.x <= 600 && this.y >= 170 && this.y <= 220){
    ctx.font = "20px Arial";
    ctx.fillStyle = "rgb(230, 230, 230)";
    ctx.fillText("Press E To Interact", this.x - 50, this.y + 65);
    plinkoChair = true;
  } else {
    plinkoChair = false;
  } 

  //Blackjack chair
  if (this.x >= 420 && this.x <= 480 && this.y >= 290 && this.y <= 330 || this.x >= 270 && this.x <= 330 && this.y >= 270 && this.y <= 410 || this.x >= 190 && this.x <= 230 && this.y >= 340 && this.y <= 380 || this.x >= 120 && this.x <= 180 && this.y >= 280 && this.y <= 330) {
    ctx.font = "20px Arial";
    ctx.fillStyle = "rgb(230, 230, 230)";
    ctx.fillText("Press E To Interact", this.x - 50, this.y + 65);
    jackChair = true;
  } else {
    jackChair = false;
  }

  //Steal chips if char is next to chips
if ((char1.x <= 270 && char1.x >= 230 && char1.y >= 600 && char1.y <= 640) || (char1.x <= 50 && char1.x >= 10 && char1.y >= 420 && char1.y <= 460) || (char1.x <= 820 && char1.x >= 780 && char1.y >= 330 && char1.y <= 370) || (char1.x <= 470 && char1.x >= 430 && char1.y >= 30 && char1.y <= 70) || (char1.x <= 900 && char1.x >= 860 && char1.y >= 0 && char1.y <= 30) ) {
    ctx.font = "20px Arial";
    ctx.fillStyle = "rgb(230, 230, 230)";
    ctx.fillText("Press E To Interact", this.x - 50, this.y + 65);
    chips = true;
} else {
  chips = false;
}
  //Start the respective game based on which chair was interacted with or give money if interacted with chips
  if (diceChair == true && eKeyPressed == true) {
    diceGame = true;
    diceHTML();
  } else if (plinkoChair == true && eKeyPressed == true) {
    plinkoGame = true;
    plinkoHTML();
  } else if (jackChair == true && eKeyPressed == true) {
    blackjack = true;
    jackHTML();
  } else if (chips == true && eKeyPressed == true) {
     if (wallet < 1000) {
      wallet += 5;
     }
  }
  }
}




//Create character
let char1 = new char();

//Call draw function once all page assets are loaded
window.addEventListener("load", draw);

function draw() {

//Only run start room code if games aren't active
if (diceGame == false && plinkoGame == false && blackjack == false) {
// Background IMG
if (backgroundImg.complete == true) {
ctx.drawImage(backgroundImg, 0, 0);
}
//Char Imgs updating
char1.drawing();

//Char Movement
char1.move();

//Char dice alert
char1.alert();
} else if (diceGame == true) {
  diceDraw();
} else if (plinkoGame == true) {
  plinkoDraw();
} else if (blackjack == true) {
  jackDraw();
}

//Always run

//Wallet display

//Rectangle
ctx.fillStyle = "rgb(180, 180, 180)";
ctx.beginPath();
ctx.roundRect(10, 10, 100, 30, 10);
ctx.fill();

//Balance number
ctx.font = "13px annivers";
ctx.fillStyle = "black";
ctx.fillText(`Balance: ${wallet}$`, 12, 30);

//Gambler img

if (gambler == true && gamblerImg.complete == true){
  ctx.drawImage(gamblerImg, 0, 0);
}
//Request animation frame

requestAnimationFrame(draw);
}


// Listen for when a key is pressed
document.addEventListener("keydown", keydownHandler);
function keydownHandler(e) {
  if (e.code == "ArrowRight" || e.code == "KeyD") {
    rightKeyPressed = true;
  } else if (e.code == "ArrowDown" || e.code == "KeyS") {
    downKeyPressed = true;
  } else if (e.code == "ArrowUp" || e.code == "KeyW") {
    upKeyPressed = true;
  } else if (e.code == "ArrowLeft" || e.code == "KeyA") {
    leftKeyPressed = true;
  } else if (e.code == "KeyE") {
    eKeyPressed = true;
  }
}

//Listen for when a key is released
document.addEventListener("keyup", keyupHandler);
function keyupHandler(e) {
  if (e.code == "ArrowRight" || e.code == "KeyD") {
    rightKeyPressed = false;
  } else if (e.code == "ArrowDown" || e.code == "KeyS") {
    downKeyPressed = false;
  } else if (e.code == "ArrowUp" || e.code == "KeyW") {
    upKeyPressed = false;
  } else if (e.code == "ArrowLeft" || e.code == "KeyA") {
    leftKeyPressed = false;
  } else if (e.code == "KeyE") {
    eKeyPressed = false;
  }
}

//Set functions to find direction and movement
function charImgsDirection (direction) {
  if (rightKeyPressed == true) {
    return  "right";
  } else if (leftKeyPressed == true) {
    return  "left";
  } else if (upKeyPressed == true) {
    return  "back"; 
  } else if (downKeyPressed == true) {
    return  "front";
  } else {
    return direction;
  }
  }

  function charImgsMove() {
    if (rightKeyPressed == true) {
      return  "move";
    } else if (leftKeyPressed == true) {
      return  "move";
    } else if (upKeyPressed == true) {
      return  "move";
    } else if (downKeyPressed == true) {
      return  "move";
  } else {
    return "still";
  }
}

//Alternate foot movements
setInterval(() => {
  leftFoot = !leftFoot;
}, 200);


function footSwap() {
if (leftFoot == true) {
  return "left";
} else {
  return "right";
}
}


//Make function for wins
function win() {
  //Reset variables
  winning = true;
  losing = false;
  if (blackjack == true) {
    winMultiplier = 2;
  }
  wallet += (bet * winMultiplier);
  wallet = Math.round(wallet);
 
  }
  

  //Leave Game function
  function leaveGame() {
    //Reset variables
    diceGame = false;
    plinkoGame= false;
    blackjack = false;

    //Reset html variables
        document.getElementById(`dice-bet`).innerHTML = ``;
document.getElementById(`dice-odds`).innerHTML = ``;
document.getElementById(`dice-btn`).innerHTML = ``;
document.getElementById(`leave-game`).innerHTML = ``;
document.getElementById(`plinko-btn`).innerHTML = ``;
document.getElementById(`plinko-bet`).innerHTML = ``;
document.getElementById(`plinko-allIn`).innerHTML = ``;
document.getElementById(`dice-allIn`).innerHTML = ``;
document.getElementById(`jack-btn`).innerHTML = ``;
document.getElementById(`jack-bet`).innerHTML = ``;
document.getElementById(`jack-allIn`).innerHTML = ``;
document.getElementById(`jack-hit`).innerHTML = ``;
document.getElementById(`jack-stand`).innerHTML = ``;
document.getElementById(`jack-split`).innerHTML = ``;
    //Initiate gambler retention sequence
    alert("You are missing out on generational wealth.");
    gambler = true;
    //Make the image last two seconds
setTimeout(() => {
  gambler = false;
}, 2000);
    alert("come back soon");



  }

  //All In Function
function allIn() {
  bet = wallet;
  if(plinkoGame == true) {
    plinkoPlay();
  } else if (diceGame == true) {
    dicePlay();
  }
}