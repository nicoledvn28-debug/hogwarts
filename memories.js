// Background music
const music = document.getElementById("bgMusic");

music.volume = 0.5;

window.addEventListener("load", () => {
    music.play().catch(() => {
        console.log("Browser blocked autoplay.");
    });
});