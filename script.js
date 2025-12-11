let deck = [];
let playerCards = [];
let dealerCards = [];
let playerScore = 0;
let dealerScore = 0;
let gameOver = false;
let dealerHidden = true;
let wins = 0;
let losses = 0;
let ties = 0;

function crearDeck() {
  const tipos = ["♠", "♥", "♦", "♣"];
  const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  deck = [];
  for (let tipo of tipos) {
    for (let valor of valores) {
      deck.push({ valor, tipo });
    }
  }
  deck.sort(() => Math.random() - 0.5);
}

function valorCarta(carta) {
  if (["J", "Q", "K"].includes(carta.valor)) return 10;
  if (carta.valor === "A") return 11;
  return parseInt(carta.valor);
}

function calcularPuntaje(mano) {
  let total = 0;
  let ases = 0;

  for (let carta of mano) {
    total += valorCarta(carta);
    if (carta.valor === "A") ases++;
  }

  while (total > 21 && ases > 0) {
    total -= 10;
    ases--;
  }
  return total;
}

function mostrarCartas() {
  const playerDiv = document.getElementById("player-cards");
  const dealerDiv = document.getElementById("dealer-cards");

  playerDiv.innerHTML = "";
  dealerDiv.innerHTML = "";

  playerCards.forEach(carta => {
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = carta.valor + carta.tipo;
    playerDiv.appendChild(div);
  });

  dealerCards.forEach((carta, i) => {
    const div = document.createElement("div");
    div.className = "card";
    
    if (i === 0 && dealerHidden) {
      div.classList.add("back");
    } else {
      div.textContent = carta.valor + carta.tipo;
    }

    dealerDiv.appendChild(div);
  });

  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("dealer-score").textContent = dealerHidden ? "?" : dealerScore;
}

function mostrarResultado(mensaje, resultado) {
  document.getElementById("result").textContent = mensaje;
  gameOver = true;
  dealerHidden = false;
  mostrarCartas();

  if (resultado === "win") wins++;
  else if (resultado === "lose") losses++;
  else if (resultado === "tie") ties++;

  document.getElementById("wins").textContent = wins;
  document.getElementById("losses").textContent = losses;
  document.getElementById("ties").textContent = ties;
}

function nuevoJuego() {
  crearDeck();
  playerCards = [deck.pop(), deck.pop()];
  dealerCards = [deck.pop(), deck.pop()];
  playerScore = calcularPuntaje(playerCards);
  dealerScore = calcularPuntaje(dealerCards);
  dealerHidden = true;
  gameOver = false;
  document.getElementById("result").textContent = "";

  if (dealerScore === 21) {
    dealerHidden = false;
    mostrarCartas();
    mostrarResultado("💀 La máquina tiene Blackjack. Perdiste.", "lose");
    return;
  }

  mostrarCartas();
}

function pedirCarta() {
  if (gameOver) return;

  playerCards.push(deck.pop());
  playerScore = calcularPuntaje(playerCards);
  mostrarCartas();

  if (playerScore > 21) {
    mostrarResultado("😵 ¡Te pasaste de 21! Gana la máquina.", "lose");
  }
}

function plantarse() {
  if (gameOver) return;

  dealerHidden = false;

  while (dealerScore < 17) {
    dealerCards.push(deck.pop());
    dealerScore = calcularPuntaje(dealerCards);
  }

  mostrarCartas();

  if (dealerScore === playerScore) {
    mostrarResultado("🤝 Empate.", "tie");
  } else if (dealerScore > 21) {
    mostrarResultado("🎉 La máquina se pasó, ¡ganaste!", "win");
  } else if (dealerScore === 21) {
    mostrarResultado("💀 La máquina logra 21. Perdiste.", "lose");
  } else if (dealerScore > playerScore) {
    mostrarResultado("💀 Gana la máquina.", "lose");
  } else {
    mostrarResultado("🔥 ¡Ganaste!", "win");
  }
}

document.getElementById("btn-new").addEventListener("click", nuevoJuego);
document.getElementById("btn-hit").addEventListener("click", pedirCarta);
document.getElementById("btn-stand").addEventListener("click", plantarse);

nuevoJuego();