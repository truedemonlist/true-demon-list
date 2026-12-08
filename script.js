let score = 0;

const demons = document.querySelectorAll("#demons h1");

function demonGacha() {
    const body = document.getElementById("demons");

    body.innerHTML = `
        <button id="openCard" onclick="getDemon()">open card</button>
        <h1 id="pulledText">open your card</h1>
        <h1 id="score">Score: 0</h1>
        <input id="playerName"></input>
        <button onclick="submitScore()">Submit score</button>
    `;
}

const db = supabase.createClient("https://terqxarvqvsvdgymrtxd.supabase.co", "sb_publishable_8n98Z8IYZSlNSQLbuo-w4w_Yo54s0A8");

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

async function submitScore() {
    const name = document.getElementById("playerName").value;

    const { error } = await db
        .from("scores")
        .insert({ player_name: name, score: score });

    if (error) {
        console.log("error:", error.message);
    } else {
        console.log("saved!");
    }
}

async function loadLeaderboard() {
    const { data, error } = await db
        .from("scores")
        .select("player_name, score")
        .order("score", { ascending: false })
        .limit(10);

    if (error) {
        console.log("error:", error.message);
        return;
    }

    const list = document.getElementById("dgleaderboard");
    list.innerHTML = "";

    data.forEach(row => {
        const li = document.createElement("li");
        li.textContent = row.player_name + ": " + row.score;
        list.appendChild(li);
    });
}

loadLeaderboard();
