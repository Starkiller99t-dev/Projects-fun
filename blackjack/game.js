// Black Jack
// Language: JavaScript (the Code.org App Lab dialect of JavaScript)
// Developed around April 2024 for AP Computer Science Principles (Code.org App Lab).
// Recovered and bug-fixed in December 2026. All card images in /images are
// original generic cards made for this project (no third-party artwork).
setScreen("Start");
var win;
var playerSum;
var dealerSum;
var playerAces;   // aces in the player's hand still counting as 11
var dealerAces;   // aces in the dealer's hand still counting as 11
var playerCards;  // how many cards the player holds
var dealerCards;  // how many cards the dealer holds
var maxCards = 12;
var list = ["ace", 2, 3, 4, 5, 6, 7, 8, 9, 10, "jack", "queen", "king"];
var imgList = ["ace.png", "2.png", "3.png", "4.png", "5.png", "6.png", "7.png",
"8.png", "9.png", "10.png", "jack.png", "queen.png", "king.png"];
onEvent("infoButton", "click", function( ) {
  setScreen("infoScreen");
});
onEvent("returnInfoButton", "click", function( ) {
  setScreen("Start");
});
onEvent("startButton", "click", function( ) {
  reset();
  setScreen("Options");
  playerDraw();
  playerDraw();
  setText("UserNumberDisplay", playerSum);
  // the dealer is always dealt so the cards can be seen before any result screen
  dealerDraw();
  dealerDraw();
  setText("dealerDisplayNumber", dealerSum);
  if (playerSum == 21) {
    win = 1;
    showResult("blackJackWin");
  } else {
    if (dealerSum == 21) {
      showResult("blackJackLoss");
    }
  }
});
onEvent("hitButton", "click", function( ) {
  if (playerCards < maxCards) {
    playerDraw();
  }
  setText("UserNumberDisplay", playerSum);
  if (playerSum >= 22) {
    showResult("Loss");
  }
});
onEvent("standButton", "click", function( ) {
  // lock the buttons so nothing can be clicked while the dealer plays
  setProperty("hitButton", "disabled", true);
  setProperty("standButton", "disabled", true);
  dealerTurn();
});
// the dealer shows one card at a time, waiting 3 seconds (3000 ms) between each
function dealerTurn() {
  if (dealerSum < playerSum && dealerSum < 18 && dealerCards < maxCards) {
    setTimeout(function( ) {
      dealerRoll();
      dealerTurn();
    }, 3000);
  } else {
    // pause once more so the last card can be seen, then show the result
    setTimeout(function( ) {
      finishRound();
    }, 3000);
  }
}
// waits 3 seconds (3000 ms) so the cards can be seen, then shows the result screen
function showResult(screen) {
  setProperty("hitButton", "disabled", true);
  setProperty("standButton", "disabled", true);
  setTimeout(function( ) {
    setScreen(screen);
  }, 3000);
}
function finishRound() {
  if (dealerSum >= 22) {
    setScreen("Win");
  } else {
    if (playerSum > dealerSum) {
      setScreen("advantageWin");
    } else {
      if (playerSum < dealerSum) {
        setScreen("advantageLoss");
      } else {
        setScreen("pushScreen");
      }
    }
  }
}
// every result screen has a button that goes back to the start screen
var returnList = ["returnButton", "returnWin", "returnLoss", "returnBlackJackWin",
"returnBlackJackLoss", "returnAdvantageWin", "returnAdvantageLoss"];
for (var i = 0; i < returnList.length; i++) {
  onEvent(returnList[i], "click", function( ) {
    setScreen("Start");
  });
}
// value of a card: face cards are 10, an ace starts as 11
function cardValue(card) {
  if (card == "king" || card == "queen" || card == "jack") {
    return 10;
  }
  if (card == "ace") {
    return 11;
  }
  return card;
}
function playerDraw() {
  var index = randomNumber(0, 12);
  var card = list[index];
  var value = cardValue(card);
  if (card == "ace") {
    playerAces = playerAces + 1;
  }
  playerSum = playerSum + value;
  // an ace turns from 11 into 1 if the hand goes over 21
  while (playerSum > 21 && playerAces > 0) {
    playerSum = playerSum - 10;
    playerAces = playerAces - 1;
  }
  setProperty("playerCard" + playerCards, "image", imgList[index]);
  showElement("playerCard" + playerCards);
  playerCards = playerCards + 1;
}
function dealerDraw() {
  var index = randomNumber(0, 12);
  var card = list[index];
  var value = cardValue(card);
  if (card == "ace") {
    dealerAces = dealerAces + 1;
  }
  dealerSum = dealerSum + value;
  while (dealerSum > 21 && dealerAces > 0) {
    dealerSum = dealerSum - 10;
    dealerAces = dealerAces - 1;
  }
  setProperty("dealerCard" + dealerCards, "image", imgList[index]);
  showElement("dealerCard" + dealerCards);
  dealerCards = dealerCards + 1;
}
function dealerRoll() {
  if (dealerSum < 18) {
    dealerDraw();
    setText("dealerDisplayNumber", dealerSum);
  }
}
function reset() {
  win = 0;
  playerSum = 0;
  dealerSum = 0;
  playerAces = 0;
  dealerAces = 0;
  playerCards = 0;
  dealerCards = 0;
  for (var i = 0; i < maxCards; i++) {
    hideElement("playerCard" + i);
    hideElement("dealerCard" + i);
  }
  setText("UserNumberDisplay", 0);
  setText("dealerDisplayNumber", 0);
  setProperty("hitButton", "disabled", false);
  setProperty("standButton", "disabled", false);
}
