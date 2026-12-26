//Plinko game vars
let Engine = Matter.Engine;
let World = Matter.World;
let Events = Matter.Events;
let Bodies = Matter.Bodies;

let particles = [];
let engine;
let world;
let floor;
let floors = [];
let mult = 0;
let multipliers = [];
let pairs = [];
let frameCount = 0;
let pegArray = [];
let buckets = [];
let color;
let rows = 10;
let spacingX = 80;
let spacingY = 50;
let startY = 120;

//Setup up matter.js and collisions
function setup() {
    engine = Engine.create();
    world = engine.world;

//Create Collision function
function collision(event) {
let pairs = event.pairs;

for (let i = 0; i < pairs.length; i++){
    let bodyA = pairs[i].bodyA;
    let bodyB = pairs[i].bodyB;
    let floorHit = false;
    //If floor hit, identify particle and remove it
    let particleBody = null;
    let floorBody = null;
    
    if(bodyA.label == 'particle' && bodyB.label == "floor") {
     particleBody = bodyA;
     floorBody = bodyB
     floorHit = true;
    } else if  (bodyA.label == 'floor' && bodyB.label == 'particle') {
      particleBody = bodyB;
      floorBody = bodyA;
      floorHit = true;
    }

    if (floorHit == true) {
        //Payout 
        let payout = floorBody.multiplier * particleBody.bet;
        wallet += payout;
        wallet = Math.round(wallet);

        //Remove particle from world
        World.remove(world, particleBody);

        //Loop to find which index the particle we need to remove is in
        for (let x = 0; x < particles.length; x++) {
            if (particles[x].body == particleBody) {
                particles.splice(x, 1);
                break;
            }
        }
    }

}
}


Events.on(engine, 'collisionStart', collision);

//Create floors with all the different multipliers
for (let i = 0;  i < 12; i++) {
    let w = cnv.width/12 ;
    let h = 35
    let x = i * w + (w / 2);
    let y = cnv.height - h /2 ;
if (i == 11 || i == 0) {
mult = 16;
} else if (i == 10 || i == 1) {
    mult = 4;
}else if (i == 9 || i == 2) { 
    mult = 2;
}else if (i == 8 || i == 3) {
    mult = 1;
}else if (i == 7 || i == 4) {
    mult = 0.5;
} else if (i == 6 || i == 5) {
mult = 0.2;
}
multipliers.push(mult);
floor = new Floor(x, y, w, h, mult);
floors.push(floor);
}
//Create Walls
wallLeft = new Boundary (0, cnv.height, 2.5, cnv.height)
wallRight = new Boundary (cnv.width - 2.5, cnv.height, 2.5, cnv.height)


//Create Buckets
for (let i = 0; i < 13; i++) {
    let x = i * cnv.width/12
    let h = 75
    let w = 5
    let y = cnv.height - h /2 ;
    let bucket = new Boundary(x, y, w, h);
    buckets.push(bucket);
    
}


//Create pegs
    for (let row = 0; row < rows + 1; row++){
        let pegsInRow = row + 3;
        let rowWidth = (pegsInRow - 1) * spacingX;
        let startX = (cnv.width - rowWidth) / 2;


        for (let col = 0; col < pegsInRow; col++) {
            let x = startX + col * spacingX;
            let y = startY + row * spacingY;
            let peg = new Peg(x, y, 6);
            pegArray.push(peg);
        }

    }
    

}
//Create a class for particles
class Particle {
    constructor(x, y, r, betAmount) {
        let options = {
            isStatic: false,
            restitution: 0.6
        }
    this.r = r;
    this.color = `rgb(${Math.random() * 255},${Math.random() * 255}, ${Math.random() * 255})`
this.body = Bodies.circle(x, y, r, options);
this.body.label = "particle";
this.body.bet = betAmount;
World.add(world, this.body);
}
//Show the particles
showParticles() {
 let pos = this.body.position;

 ctx.save();
 ctx.fillStyle = this.color;
 ctx.strokeStyle = "white";
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, this.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

}
}
//Create a class for pegs
class Peg{
    constructor(x, y, r){
        let options = {
            isStatic: true
        }
        this.r = r;
        this.body = Bodies.circle(x, y, r, options,);
        World.add(world, this.body);
    }
//Show the pegs
    showPegs() {
        let pos = this.body.position

        ctx.save();
        ctx.fillStyle = "grey"
        ctx.strokeStyle = "grey";
         ctx.beginPath();
         ctx.arc(pos.x, pos.y, this.r, 0, Math.PI * 2);
         ctx.fill();
         ctx.stroke();
         ctx.restore();

    }
}



//Create a class for all the different floor elements that will have different multipliers and colors to each
class Floor {
    constructor(x, y, w, h, multiplier) {
    let options = {
        isStatic: true
    };

    this.body = Bodies.rectangle(x, y, w, h, options, multiplier);
    this.body.label = 'floor';
    this.body.multiplier = multiplier;
    this.w = w;
    this.h = h;
    World.add(world, this.body)
 
}
//Show floors
showFloor(i){
    if (multipliers[i] == 16) {
        color = "green";
        } else if (multipliers[i] == 4) {
            color = "limegreen"
        } else if (multipliers[i] == 2) {
            color = "lightgreen"
        } else if (multipliers[i] == 1) {
            color = "yellow"
        } else if (multipliers[i] == 0.5) {
            color = "orange"
        } else if (multipliers[i] == 0.2) {
            color = "red"
        }
let pos = this.body.position;
ctx.save();
ctx.fillStyle = color
ctx.strokeStyle = color;
 ctx.fillRect(pos.x - this.w / 2, pos.y - this.h / 2, this.w, this.h);
 ctx.restore();
}
}

//Create a class for boundary for walls and buckets
class Boundary{

constructor(x, y, w, h){
    let options = {
        isStatic: true
    };

    this.body = Bodies.rectangle(x, y, w, h, options);
    this.w = w;
    this.h = h;
    World.add(world, this.body)
}

//Show the boundary
showBoundary(){
    let pos = this.body.position;
    ctx.save();
    ctx.fillStyle = "grey"
    ctx.strokeStyle = "grey";
     ctx.fillRect(pos.x - this.w / 2, pos.y - this.h / 2, this.w, this.h);
     ctx.restore();
}
}

//make all the buttons and inputs
function plinkoHTML() {
    document.getElementById(`plinko-bet`).innerHTML = `<input type="number" id="bet-input" style="position:absolute;left:300px;top:300px;width:60px;" />`;
    document.getElementById(`plinko-btn`).innerHTML = `<button style="position:absolute;left:200px;top:400px;width:150px;">Play </button>`;
    document.getElementById(`plinko-allIn`).innerHTML = `<button style="position:absolute;left:200px;top:500px;width:150px;">All In </button>`;
    document.getElementById(`leave-game`).innerHTML = `<button style="position:absolute;left:1380px;top:100px;width:105px;">Leave Game</button>`;
}
//Listen for events
document.getElementById("plinko-btn").addEventListener("click", plinkoBtnClicked);
document.getElementById("plinko-allIn").addEventListener("click", allIn);
document.getElementById("leave-game").addEventListener("click", leaveGame);

//Drawing 
function plinkoDraw() {
 
    //Call setup only one time
    if (!engine){
        setup();
    }
  
    Engine.update(engine);
     // Background
     ctx.fillStyle = "rgb(23, 22, 31)";
     ctx.fillRect(0, 0, cnv.width, cnv.height);
     
     //Draw Plinko balls
     for (let i = 0; i < particles.length; i++) {
        particles[i].showParticles();
     }

     //Draw Plinkos
     for (let i = 0; i < pegArray.length; i++) {
        pegArray[i].showPegs();
     }

     //Draw Floor
     for( let i = 0; i < floors.length; i++) {
        floors[i].showFloor(i);
     }

     //Draw Buckets
     for (let i = 0; i < buckets.length; i++) {
        buckets[i].showBoundary()
     }
     //Draw multipliers
     for(let i = 0; i < multipliers.length; i++) {
        ctx.font = "18px sans-serif";
     ctx.fillStyle = "White";
     ctx.fillText(`${multipliers[i]}x`, ((cnv.width/12) * i) + 40, 750);
     }
     //Writing
     ctx.font = "15px rubik";
     ctx.fillStyle = "White";
     ctx.fillText("Enter bet amount :", 40, 235);

     //Update frameCount
     frameCount++;

}

//function for when the play button is pressed
function plinkoBtnClicked() {
    bet = document.getElementById("bet-input").value;
    plinkoPlay();
}

function plinkoPlay() {
    
    //Only run if bet is valid
  if (bet <= wallet && bet >= 0) { 
    wallet -= bet;
        let sign = 1;
        if (Math.random() < 0.5) {
            sign = -1;
        }
        let pX =  cnv.width/2  + Math.random() * 3 * sign;
        let p = new Particle(pX, 50, 10, bet);
        particles.push(p);
    }
        
    
}