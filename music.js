// music.js
if (!window.audioPlayer) {
    window.audioPlayer = new Audio("music.mp3"); // Replace with your music file path
    window.audioPlayer.loop = true;
    window.audioPlayer.volume = 0.5;

    // Try to autoplay, wait for user interaction if blocked
    window.audioPlayer.play().catch(() => {
        document.body.addEventListener("click", () => {
            window.audioPlayer.play();
        }, { once: true });
    });
}
