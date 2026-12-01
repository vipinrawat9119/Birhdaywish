
// Start the birthday surprise
function startSurprise() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("birthday").classList.remove("hidden");

    window.scrollTo(0, 0);
    createConfetti();
}

// Blow out the candles
function blowCandles() {
    const candles = document.getElementById("candles");
    const button = document.getElementById("candleBtn");
    const hint = document.getElementById("candleHint");
    const gift = document.getElementById("giftSection");

    candles.innerHTML = "✨ ✨ ✨";
    button.innerText = "Wish Made! 💗";
    button.disabled = true;
    button.style.opacity = "0.6";

    hint.innerText = "May your wish come true! 🌟";

    gift.classList.remove("hidden");

    createConfetti();
}

// Open the birthday gift
function openGift() {
    document.getElementById("birthday").classList.add("hidden");
    document.getElementById("letter").classList.remove("hidden");

    window.scrollTo(0, 0);
    createConfetti();
}

// Floating hearts animation
function createHearts() {
    const container = document.getElementById("hearts");
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerText = ["💗", "💕", "🌸", "✨", "💖"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Confetti animation
function createConfetti() {
    const symbols = ["🎉", "✨", "💗", "🌸", "💕"];

    for (let i = 0; i < 35; i++) {
        const item = document.createElement("div");

        item.className = "confetti";
        item.innerText = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        item.style.left = Math.random() * 100 + "vw";
        item.style.fontSize = (15 + Math.random() * 15) + "px";
        item.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 5000);
    }
}

// Start floating hearts
setInterval(createHearts, 600);
