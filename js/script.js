// ----------------------------
// Romantic Valentine JS
// ----------------------------

let noCount = 0;

// Images and messages
const images = [
    "images/no1.jpg",
    "images/no2.jpg",
    "images/no3.jpg",
    "images/no4.jpg",
    "images/no5.jpg",
    "images/no6.jpg",
    "images/no7.jpg"
];

const messages = [
    "Think again 🥺",
    "Are you sure? 😢",
    "Pleaseeee 💔",
    "Don't break my heart 😭",
    "I'm getting sad now 🥹",
    "Last chance 😖",
    "I can't take this anymore 😭"
];

// DOM elements
const mainImage = document.getElementById("mainImage");
const message = document.getElementById("message");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const music = document.getElementById("bgMusic");
const floatingText = document.getElementById("floatingText");

// ----------------------------
// FORCE autoplay (muted initially)
// ----------------------------
music.volume = 0.7;
music.muted = true;
music.play().catch(() => console.log("Autoplay blocked"));

// Unmute music on first user interaction
function unmuteMusic() {
    music.muted = false;
    music.play();
}

// Trigger unmute on first click, touch, or keypress
document.addEventListener("click", unmuteMusic, { once: true });
document.addEventListener("touchstart", unmuteMusic, { once: true });
document.addEventListener("keydown", unmuteMusic, { once: true });

// ----------------------------
// Floating love text typing
// ----------------------------
const loveText = "Oeeee............\nSapana.....Hehe😘😘😘";

let textIndex = 0;
floatingText.style.color = "darkblue";

function typeText() {
    if (textIndex < loveText.length) {
        floatingText.innerText += loveText[textIndex];
        textIndex++;
        setTimeout(typeText, 200);
    } else {
        setTimeout(() => {
            floatingText.innerText = "";
            textIndex = 0;
            typeText();
        }, 2000);
    }
}
typeText();

// ----------------------------
// YES button
// ----------------------------
yesBtn.addEventListener("click", () => {
    document.querySelector(".container").style.display = "none";

    const final = document.createElement("div");
    final.style.cssText = `
        min-height:100vh;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        text-align:center;
        background:#fff;
    `;

    final.innerHTML = `
        <img src="images/yes-final.jpg" style="width:260px;border-radius:20px;margin-bottom:20px;">
        <h1 style="color:#ff2f6d;font-size:42px;">YAYYYY ❤️🥰</h1>
        <p style="color:#ff4d6d;font-size:22px;">
            You just made me the happiest person alive 💕
        </p>
    `;

    document.body.appendChild(final);
    launchHearts(60);
});

// ----------------------------
// NO button
// ----------------------------
noBtn.addEventListener("click", () => {
    if (noCount < images.length) {
        mainImage.src = images[noCount];
        message.innerText = messages[noCount];
        noCount++;
        launchHearts(3);
    } else {
        moveNoButton();
    }
});

function moveNoButton() {
    noBtn.style.position = "fixed";
    noBtn.style.left = Math.random() * (window.innerWidth - 80) + "px";
    noBtn.style.top = Math.random() * (window.innerHeight - 50) + "px";
}

// ----------------------------
// Hearts animation
// ----------------------------
function launchHearts(num) {
    for (let i = 0; i < num; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.animationDuration = 2 + Math.random() * 3 + "s";
        heart.style.width = heart.style.height = 10 + Math.random() * 20 + "px";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }
}