  //Blackjack game vars

  let playerHand = [];
  let playerHand2 = [];
  let dealerHand = [];
  let values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  let suits = ['hearts', 'spades', 'diamonds', 'clubs'];
  let deck = [];
  let symbols = {
    hearts: { symbol: "♥", color: "red" },
    diamonds: { symbol: "♦", color: "red" },
    spades: { symbol: "♠", color: "black" },
    clubs: { symbol: "♣", color: "black" }
  }
  let card = {
    x: 400,
    y: 200,
    w: 100,
    h: 200  
  }
  let jackPlaying = false;
  let roundOver = false;
  let split = false;
  let currentHand = 1;
  let spacing1 = 105;
  let spacing2 = 105;
  let hand1Outcome = "";
  let hand2Outcome = "";



  //Create new deck
  function createDeck() {
  deck = [];
  for (let i = 0; i < values.length; i++) {
    for (let j = 0; j < suits.length; j++) {
      deck.push(`${values[i]} of ${suits[j]}`);
    }
  }
  shuffle(deck);
  }

  //Make a function to shuffle the deck
  function shuffle(deck) {
    //Shuffle 500 times
  for(let i = 0; i < 500; i++) {
    let place1 = Math.floor(Math.random() * deck.length);
    let place2 = Math.floor(Math.random() * deck.length);
    let temporary = deck[place1];
    deck[place1] = deck[place2];
    deck[place2] = temporary;
  }
  }

  //Add the buttons and inputs in the canvas
  function jackHTML() {
      document.getElementById(`jack-bet`).innerHTML = `<input type="number" id="bet-input" style="position:absolute;left:300px;top:300px;width:60px;" />`;
      document.getElementById(`jack-btn`).innerHTML = `<button style="position:absolute;left:200px;top:400px;width:150px;">Play </button>`;
      document.getElementById(`jack-allIn`).innerHTML = `<button style="position:absolute;left:200px;top:500px;width:150px;">All In </button>`;
      document.getElementById(`leave-game`).innerHTML = `<button style="position:absolute;left:1380px;top:100px;width:105px;">Leave Game</button>`;
      document.getElementById('jack-split').innerHTML = `<button style="position:absolute;left:200px;top:600px;width:150px;">Split</button>`;
    }

  //Listen for events
  document.getElementById("jack-btn").addEventListener("click", jackBtnClicked);
  document.getElementById("jack-allIn").addEventListener("click", allIn);
  document.getElementById("leave-game").addEventListener("click", leaveGame);
  document.getElementById("jack-hit").addEventListener("click", jackHit);
  document.getElementById("jack-stand").addEventListener("click", jackStand);
  document.getElementById("jack-split").addEventListener("click", splitBtnPressed); 

  //Draw 
  function jackDraw() {
        // Background
        ctx.fillStyle = "rgb(64, 8, 110)";
        ctx.fillRect(0, 0, cnv.width, cnv.height);

          //Writing
      ctx.font = "15px rubik";
      ctx.fillStyle = "White";
      ctx.fillText("Enter bet amount :", 40, 235);

      ctx.font = "15px rubik";
      ctx.fillStyle = "White";
      ctx.fillText("Dealer:", 670, 100);

      //only show player if the hand isn't split
      if(split == false) {
      ctx.font = "15px rubik";
      ctx.fillStyle = "White";
      ctx.fillText("Player:", 670, 350);
      }

          //Show Winnings or Losses if the hand isn't split
          if (split == false) {
    if (hand1Outcome == "win") {
          ctx.font = "100px rubik";
        ctx.fillStyle = "green";
        ctx.fillText(`+${Math.round(bet)}$`, 1100, 240);
} else if (hand1Outcome == "lose") {
        ctx.font = "100px rubik";
        ctx.fillStyle = "red";
        ctx.fillText(`-${bet}$`, 1100, 240);
} else if (hand1Outcome == "bigWin") {
    ctx.font = "100px rubik";
        ctx.fillStyle = "green";
        ctx.fillText(`+${Math.round(bet * 1.5)}$`, 1100, 240);
} else if (hand1Outcome == "tie") {
   ctx.font = "100px rubik";
        ctx.fillStyle = "gray";
        ctx.fillText(`Tie`, 1100, 240);
}
} else {
  //call the function to draw the outcome results in case of a split hand
  drawOutcomeResults(hand1Outcome, 350, 550);
  drawOutcomeResults(hand2Outcome, 850, 550);
}

      //Call to Draw cards
      if (jackPlaying == true || roundOver == true) {
        //this makes the dealer reveal his  hand at the end of the round
    let hideCard = false;

        //Call drawCard for dealer
  for (let i = 0; i < dealerHand.length; i++) {

      if (i == 1 && jackPlaying == true) {
        //hides second dealer card while playing
      hideCard = true;
      } else {
        hideCard = false;
      }
      drawCard(dealerHand[i], 550 + i * 105, 120, hideCard);
    }


    if (split == false) {
      //call draw function for playerHand and show them 
  for (let i = 0; i < playerHand.length; i++) {
    hideCard = false;
    drawCard(playerHand[i], 550 + i * 105, 370, hideCard);
  }
} else if (split == true) {
    hideCard = false;

    //Make dynamic spacing if cards are split
let maxSplitWidth = 450;
spacing1 = 105;
spacing2 = 105;
    //Spacing hand 1
if (playerHand.length > 1) {
  let adjustedSpacing = (maxSplitWidth - 90) / (playerHand.length - 1);
  if (adjustedSpacing < 105) {
    spacing1 = adjustedSpacing;
  }
}
  //Spacing hand 2
if (playerHand2.length > 1) {
  let adjustedSpacing = (maxSplitWidth - 90) / (playerHand2.length - 1);
  if (adjustedSpacing < 105) {
    spacing2 = adjustedSpacing;
  }
}

//Make writing yellow  depending on which hand is currently in play
//Make each hand seperate and draw cards for each seperately and apply spacing calculated above
if (currentHand == 1 && jackPlaying == true) {
      ctx.fillStyle = "yellow"
    } else {
  ctx.fillStyle = "White";
    }
  ctx.fillText("Hand 1:", 350, 350);
  for (let i = 0; i < playerHand.length; i++) {
    drawCard(playerHand[i], 350 + i * spacing1, 370, hideCard);
  }


    if (currentHand == 2 && jackPlaying == true) {
      ctx.fillStyle = "yellow"
    } else {
  ctx.fillStyle = "White";
    }
  ctx.fillText("Hand 2:", 850, 350);
  for (let i = 0; i < playerHand2.length; i++) {
    drawCard(playerHand2[i], 850 + i * spacing2, 370, hideCard);
  }
}
  }
  }

  //Make a function to draw outcome results for splits
  //All this does is just avoid having this code twice above
  function drawOutcomeResults(outcome, x, y) {
  ctx.font = "40px rubik";
  if (outcome == "win") {
    ctx.fillStyle = "green";
    ctx.fillText(`+${Math.round(bet)}$`, x, y);
  } else if (outcome == "bigWin") {
    ctx.fillStyle = "green";
    ctx.fillText(`+${Math.round(bet * 1.5)}$`, x, y);
  } else if (outcome == "lose") {
    ctx.fillStyle = "red";
    ctx.fillText(`-${bet}$`, x, y);
  } else if (outcome == "tie") {
    ctx.fillStyle = "gray";
    ctx.fillText(`Tie`, x, y);
  }
}
  //Draw one card at a time
  function drawCard(cardName, x, y, hideCard) {
    //make the card darkblue if not being played and stop function there
    if (hideCard == true) {
      ctx.fillStyle = "darkBlue";
      ctx.fillRect(x, y, 90, 130);
      return;
    }

    //split the card into its suit and value
    let parts = cardName.split(" of ");
    let value = parts[0];
    let suit = parts[1];

  //Draw the card white with a black outline to make it cleaner
    ctx.fillStyle = "white";
    ctx.fillRect(x, y, 90, 130);

    ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, 90, 130);

    ctx.fillStyle = symbols[suit].color;
    ctx.font = "22px rubik";
    //Draws the number in the top right corner of the card
    ctx.fillText(value, x + 10, y + 30);
    //Draw the suit just under the value
    ctx.fillText(symbols[suit].symbol, x + 10, y + 60);
  }

  //set the bet and call jackPlay once play button is clicked
  function jackBtnClicked() {
    bet = Number(document.getElementById("bet-input").value);
    if (bet >= 0 && bet <= wallet && jackPlaying == false){
    jackPlay();
    }
  }

  //make a function to allow to split your hand if the cards are the same value
  function splitBtnPressed() {
    //make sure conditions for splitting are met
    if (jackPlaying == true && playerHand.length == 2 && wallet >= bet && split == false) {
     //Find the value of both cards
     let cardValue1 =  playerHand[0].split(" of ")[0];
     let cardValue2 =  playerHand[1].split(" of ")[0];
     //Check if both cards are of the same value
     if (cardValue1 == cardValue2) {
      //Take another bet out of the wallet
       wallet -= bet;
       split = true;
       playerHand2 = [playerHand.pop(), deck.pop()];
       playerHand.push(deck.pop());
     } else {
      alert("You cannot split at this moment.");
    } 
    } else {
      alert("You cannot split at this moment."); 
    }
  }

  //Make a function for the all in button
  function allIn() {
    if (jackPlaying == false) {
    bet = wallet;
    jackPlay();
  }
}

  function jackPlay() {
    //Reset vars
    playerHand2 = [];
currentHand = 1;
split = false;
hand1Outcome = "";
hand2Outcome = "";
jackPlaying = true;
  roundOver = false;

//Add buttons only if user has started playing
    document.getElementById(`jack-hit`).innerHTML = `<button style="position:absolute;left:550px;top:700px;width:150px;">Hit </button>`;
    document.getElementById(`jack-stand`).innerHTML = `<button style="position:absolute;left:750px;top:700px;width:150px;">Stand </button>`;
   //Create a fresh deck every new game
    createDeck();
      playerHand = [deck.pop(), deck.pop()];
      dealerHand = [deck.pop(), deck.pop()];
  if (bet <= wallet && bet >= 0) { 
    wallet -= bet;  
    }
    

  }


// Function for when hit button is pressed
  function jackHit() {

  if (jackPlaying == true) {

    if (currentHand == 1) {
      //add a card to the first hand
 playerHand.push(deck.pop());
  if (countHand(playerHand) > 21) {
    if (split == true) {
      //go to the second hand as the first one has busted
      currentHand = 2;
    } else {
      //end round if split is false and hand exceeds 21
  endRound();
    }
  }
  } else if (currentHand == 2) {
    playerHand2.push(deck.pop());
    if (countHand(playerHand2) > 21) {
      //if second hand busts, call jackStand in case the first hasn't busted, lets the dealer show their cards
      jackStand();
    }
  }
  }
  }

  //Function for when stand button is pressed
  function jackStand() {
    if (jackPlaying == true) {
      if (currentHand == 1  && split == true) {
        //change current hand if jackStand is called on the first one
        currentHand = 2;
        return;
      } 

      //Only have the dealer draw if one of the hands hasn't busted
      if (countHand(playerHand) <= 21 || (split == true && countHand(playerHand2) <= 21)) {
  while (countHand(dealerHand) < 17) {
      dealerHand.push(deck.pop());
  }
  }
  endRound();
    }
  }

  //make a function to tally up the points of a hand
  function countHand(hand) {
    let total = 0;
    let aces = 0;

    //for each card in the hand, add the value to the total
    for (let i = 0; i < hand.length; i++) {
  let parts = hand[i].split(" of ");
    let value = parts[0];

      if (value == 'A') {
      total += 11;
      aces++;
    } else if (value == 'J' || value == 'Q' || value == 'K') {
      total += 10;
    } else {
      total += Number(value);
    }
    }

    //Remove aces if over 21
    while (total > 21 && aces > 0) {
      aces--;
      total -= 10;
    }

    return total;
  }

  //Make a function to end the round and reset variables
  function endRound() {
    jackPlaying = false;
    roundOver = true;
    document.getElementById("jack-hit").innerHTML = "";
document.getElementById("jack-stand").innerHTML = "";
let dealerScore = countHand(dealerHand);
//Call resultHand to find the result of each hand and set the outcome variables to the results
hand1Outcome = resultHand(playerHand, dealerScore);
if (split == true) {
 hand2Outcome = resultHand(playerHand2, dealerScore);
}
  }

  //Find the result of a hand
  function resultHand(hand, dealerScore) {
       let playerScore = countHand(hand);
    
    if(playerScore > 21 || (dealerScore <= 21 && playerScore < dealerScore) ) {
      //You lost
     return 'lose';
    } else if (dealerScore > 21 || playerScore > dealerScore) {
      //Natural BlackJack
      if(playerScore == 21 && hand.length == 2) {
      wallet += bet * 2.5;
      wallet = Math.round(wallet);
     return "bigWin";
      } else {
        //You won
      win();
      return "win";
      }
    } else {
      //Nobody won, bet returned
      wallet += bet;
      return "tie";
    } 
  }