// ----------------------------
// Romantic Valentine JS
// ----------------------------

let noCount = 0;

// Images and messages when user clicks "No"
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

// Floating love text
const loveText = "Oeeee............\nSapana.....Hehe😘😘😘";
let textIndex = 0;

// ----------------------------
// Music autoplay on first interaction
// ----------------------------
let musicStarted = false;

function startMusic() {
    if (!musicStarted) {
        music.play().catch(() => console.log("Music autoplay blocked"));
        musicStarted = true;
    }
}

// Trigger on first click, keypress, or touch
document.addEventListener("click", startMusic, { once: true });
document.addEventListener("keydown", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });

// ----------------------------
// Floating typing text effect
// ----------------------------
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
// Yes button click - final screen
// ----------------------------
yesBtn.addEventListener("click", () => {
    startMusic(); // ensure music is playing

    // Hide original container
    document.querySelector(".container").style.display = "none";

    // Create final screen
    const finalScreen = document.createElement("div");
    finalScreen.classList.add("final");
    finalScreen.style.cssText = `
        text-align: center;
        padding: 50px;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    `;

    finalScreen.innerHTML = `
        <img src="images/yes-final.jpg" style="width:250px; border-radius:20px; margin-bottom:20px;">
        <h1 style="color:#ff2f6d; font-size: 40px;">YAYYYY ❤️🥰</h1>
        <p style="color:#ff4d6d; font-size:22px;">You just made me the happiest person alive 💕</p>
    `;

    // Append final screen to body (music stays)
    document.body.appendChild(finalScreen);

    // Launch hearts
    launchHearts(50);
});

// ----------------------------
// Move "No" button randomly
// ----------------------------
function moveNoButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    launchHearts(3);
}

// ----------------------------
// No button click handler
// ----------------------------
noBtn.addEventListener("click", () => {
    startMusic(); // ensure music plays if first interaction
    if (noCount < 7) {
        mainImage.src = images[noCount];
        message.innerText = messages[noCount];
        noCount++;
        launchHearts(2);
    } else {
        moveNoButton();
    }
});

// ----------------------------
// Floating hearts effect
// ----------------------------
function launchHearts(num) {
    for (let i = 0; i < num; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.animationDuration = 2 + Math.random() * 3 + "s";
        heart.style.width = heart.style.height = 10 + Math.random() * 20 + "px";
        document.body.appendChild(heart);

        // Remove hearts after animation
        setTimeout(() => heart.remove(), 5000);
    }
}
