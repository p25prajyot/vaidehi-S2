// ===== Glitter Effect =====
function createGlitter() {
    for (let i = 0; i < 40; i++) {
        let glitter = document.createElement('div');
        glitter.classList.add('glitter');
        glitter.style.left = Math.random() * window.innerWidth + 'px';
        glitter.style.top = Math.random() * window.innerHeight + 'px';
        glitter.style.animationDuration = (Math.random() * 2 + 1) + 's';
        document.body.appendChild(glitter);
        setTimeout(() => glitter.remove(), 3000);
    }
}
createGlitter();
setInterval(createGlitter, 2000);

// ===== Floating Wishes =====
const wishes = [
    "🎉 Happy Birthday!",
    "💖 Stay Awesome!",
    "🌟 Shine Bright!",
    "🎂 Make a Wish!",
    "😍 You're Special!"
];
function createWish() {
    let wish = document.createElement('div');
    wish.classList.add('floating-wish');
    wish.innerText = wishes[Math.floor(Math.random() * wishes.length)];
    wish.style.left = Math.random() * window.innerWidth + 'px';
    wish.style.animationDuration = (Math.random() * 4 + 3) + 's';
    document.body.appendChild(wish);
    setTimeout(() => wish.remove(), 6000);
}
setInterval(createWish, 1500);

// ===== Candle Blow Detection =====
let flame = document.querySelector('.flame');
if (flame) {
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
            const audioContext = new AudioContext();
            const analyser = audioContext.createAnalyser();
            const source = audioContext.createMediaStreamSource(stream);
            source.connect(analyser);
            analyser.fftSize = 256;
            const dataArray = new Uint8Array(analyser.frequencyBinCount);

            function detectBlow() {
                analyser.getByteFrequencyData(dataArray);
                let volume = dataArray.reduce((a, b) => a + b) / dataArray.length;
                if (volume > 50) {
                    flame.style.display = 'none';
                    createSmoke();
                }
                requestAnimationFrame(detectBlow);
            }
            detectBlow();
        })
        .catch(err => console.error("Microphone error:", err));
}

// ===== Smoke Effect =====
function createSmoke() {
    for (let i = 0; i < 10; i++) {
        let smoke = document.createElement('div');
        smoke.classList.add('smoke');
        smoke.style.left = (window.innerWidth / 2 - 20) + Math.random() * 40 + 'px';
        smoke.style.top = (window.innerHeight / 2 - 150) + 'px';
        document.body.appendChild(smoke);
        setTimeout(() => smoke.remove(), 3000);
    }
}

// ===== Music =====
let music = new Audio("birthday_song.mp3");
music.loop = false;

// Play after a small delay to ensure browser allows autoplay
window.addEventListener("click", () => {
    music.play();
}, { once: true });

// Redirect when song ends
music.addEventListener("ended", () => {
    window.location.href = "vaidehi.html";
});

// Safety: If music never triggers "ended", force redirect after duration (~song length)
setTimeout(() => {
    window.location.href = "vaidehi.html";
}, 1000 * 60 * 3); // 3 minutes safety timeout

// ===== Balloons =====
function createBalloons() {
    for (let i = 0; i < 5; i++) {
        let balloon = document.createElement("img");
        balloon.src = "balloon1.png";
        balloon.className = "balloon";
        balloon.style.left = `${Math.random() * 90}vw`;
        balloon.style.animationDuration = `${4 + Math.random() * 4}s`;
        document.body.appendChild(balloon);
    }
}
createBalloons();

// ===== Extra Floating Wishes =====
function createWishes() {
    const wishesText = ["🎉 Happy Birthday!", "💖 Stay Blessed!", "🎂 Make a Wish!", "🌟 Shine On!", "🥳 Party Time!"];
    const wishesContainer = document.createElement("div");
    wishesContainer.className = "floating-wishes";
    wishesText.forEach(text => {
        let span = document.createElement("span");
        span.textContent = text;
        wishesContainer.appendChild(span);
    });
    document.body.appendChild(wishesContainer);
}
createWishes();
