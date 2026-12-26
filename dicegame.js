        //Dice game vars
        let lineX = 700;
        let inRectLineX = 0;
        let randNum = "";
        let odds = "";
        let resultLineX = 400;
        let diceBet = 0;
        let winMultiplier = 0;
        let dicePlaying = false;

        //Load all buttons and inputs
        function diceHTML() {
                document.getElementById(`dice-bet`).innerHTML = `<input type="number" id="bet-input" style="position:absolute;left:300px;top:300px;width:60px;" />`;
                document.getElementById(`dice-odds`).innerHTML = `<input type="number" id="odds-input" style="position:absolute;left:340px;top:215px;width:60px;" />`;
                document.getElementById(`dice-btn`).innerHTML = `<button style="position:absolute;left:200px;top:400px;width:150px;">Play </button>`;
                document.getElementById(`dice-allIn`).innerHTML = `<button style="position:absolute;left:200px;top:500px;width:150px;">All In </button>`;
                document.getElementById(`leave-game`).innerHTML = `<button style="position:absolute;left:1380px;top:100px;width:105px;">Leave Game</button>`;
        }

        //Button Listener
        document.getElementById("dice-btn").addEventListener("click", diceBtnClicked);
        document.getElementById("dice-allIn").addEventListener("click", allIn);
        document.getElementById("leave-game").addEventListener("click", leaveGame);

        //Draw
        function diceDraw() {
                //Dice Game Code

        //Set vars
        odds = document.getElementById("odds-input").value;
        if (odds > 99) {
                odds = 99;
        } else if (odds < 0) {
                odds = 0;
        }
        inRectLineX = odds * 6
        lineX = 400 + inRectLineX;

                // Background
                ctx.fillStyle = "rgb(71, 68, 184)";
                ctx.fillRect(0, 0, cnv.width, cnv.height);
                
                //Writing
                ctx.font = "15px rubik";
                ctx.fillStyle = "White";
                ctx.fillText("Enter bet amount :", 40, 235);
                
                ctx.font = "15px rubik";
                ctx.fillStyle = "white";
                ctx.fillText("Change Loss Odds (/100):", 40, 150);

                ctx.font = "15px rubik";
                ctx.fillStyle = "white";
                ctx.fillText("100", 1010, 440);

                ctx.font = "15px rubik";
                ctx.fillStyle = "white";
                ctx.fillText("0", 380, 440);
                
                ctx.font = "15px rubik";
                ctx.fillStyle = "white";
                ctx.fillText(`${odds}`, lineX - 8, 410);
                
                ctx.font = "15px rubik";
                ctx.fillStyle = "white";
                ctx.fillText(`${randNum}`, resultLineX - 8, 570);
                
                
                //Dice meter
                //Rect outline white
                ctx.strokeStyle = "white";
                ctx.lineWidth = 6;
                ctx.strokeRect(400, 450, 600, 70);
        
                //Rect red
                ctx.fillStyle = "red";
                ctx.fillRect(400, 450, 600, 70);

        // Rect green
        ctx.fillStyle = "green";
                ctx.fillRect(lineX, 450, 600 - inRectLineX, 70);

                //Line for odds

                ctx.lineWidth = 4;
        ctx.strokeStyle = "white";
        ctx.beginPath();
        ctx.moveTo(lineX, 450); 
        ctx.lineTo(lineX, 520); 
        ctx.stroke(); 

        //Line for results
        ctx.lineWidth = 4;
        ctx.strokeStyle = "white";
        ctx.beginPath();
        ctx.moveTo(resultLineX, 450); 
        ctx.lineTo(resultLineX, 520); 
        ctx.stroke(); 
                //Triangle above the line
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.moveTo(lineX, 440);
        ctx.lineTo(lineX - 12, 420); 
        ctx.lineTo(lineX + 12, 420); 
        ctx.fill()
        //Triangle below the line only if playing
        if(dicePlaying == true) {
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.moveTo(resultLineX, 530);
        ctx.lineTo(resultLineX - 12, 550); 
        ctx.lineTo(resultLineX + 12, 550); 
        ctx.fill()
        }


        //Show Winnings or Losses
        if (winning == true) {
                ctx.font = "100px rubik";
                ctx.fillStyle = "green";
                ctx.fillText(`+${Math.round(bet * winMultiplier) - bet}$`, 600, 240);
        } else if (losing == true) {
                ctx.font = "100px rubik";
                ctx.fillStyle = "red";
                ctx.fillText(`-${bet}$`, 600, 240);
        }
        }

        //Function for when the play button is pressed
        function diceBtnClicked() {
                bet = Number(document.getElementById("bet-input").value);
                dicePlay();
        }

        function dicePlay() {
                //Find the win Multiplier
        winMultiplier = 100 / (100 - odds);

        //make sure conditions are met ot be able to play
                if(wallet < bet || bet < 0){
        dicePlaying = false;
                } else {
                        dicePlaying = true;
                wallet -= bet;
        randNum = Math.floor((Math.random() * 100));
        resultLineX = 400 + randNum * 6;

        if (randNum >= odds) {
                win();
        } else {
                winning = false;
                losing = true;
        }
                }
        }