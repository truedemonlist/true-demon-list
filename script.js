document.querySelectorAll("#demons h1, #demons h3, #demons iframe").forEach((el, i) => {
    el.style.animationDelay = (i * 0.1) + "s";
});

function demonGacha() {
    const body = document.getElementById("demons");
    body.innerHTML=`<button id ="openCard" onclick="getDemon()">open card</button> <h1 id = "pulledText">open your card</h1>`
}

const demons = document.querySelectorAll("#demons h1")
function getDemon() {
    const pick = demons[Math.floor(Math.random() * demons.length)].textContent;
    document.getElementById("pulledText").textContent = pick
    if (pick === "#1. Stalemate Redux") {
        pulledText.style.color = "yellow";
    } else {
        pulledText.style.color = "white";
    }
}
