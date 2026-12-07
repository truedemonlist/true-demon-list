let score = 0;

const demons = document.querySelectorAll("#demons h1");

function demonGacha() {
    const body = document.getElementById("demons");

    body.innerHTML = `
        <button id="openCard" onclick="getDemon()">open card</button>
        <h1 id="pulledText">open your card</h1>
        <h1 id="score">Score: 0</h1>
    `;
}

function getDemon() {
    const randomIndex = Math.floor(Math.random() * demons.length);

    const pick = demons[randomIndex].textContent;

    document.getElementById("pulledText").textContent = pick;

    if (pick === "#1. Stalemate Redux") {
        document.getElementById("pulledText").style.color = "yellow";
    } else {
        document.getElementById("pulledText").style.color = "white";
    }
    score += demons.length - randomIndex;

    document.getElementById("score").textContent = "Score: " + score;
}
