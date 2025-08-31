document.addEventListener("DOMContentLoaded", () => {
    const introContainer = document.getElementById("intro-container");
    const introVideo = document.getElementById("intro-video");
    const skipBtn = document.getElementById("skip-btn");
    const mainContent = document.getElementById("main-content");

    // Buat audio intro
    const introMusic = new Audio("intro.mp3");
    introMusic.volume = 0.7; // atur volume (0.0 - 1.0)
    introMusic.loop = false; // tidak diulang, biar sekali saja

    // Fungsi untuk mengakhiri intro
    function endIntro() {
        introContainer.classList.add("fade-out");

        // Stop musik
        introMusic.pause();
        introMusic.currentTime = 0;

        introContainer.addEventListener("animationend", () => {
            introContainer.style.display = "none";
            mainContent.classList.remove("hidden");
        }, { once: true });
    }

    // Deteksi layar kecil (hp)
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (isMobile) {
        // Langsung skip intro di hp
        introContainer.style.display = "none";
        mainContent.classList.remove("hidden");
    } else {
        // Desktop: mainkan video & musik
        introVideo.play();

        // Mainkan musik saat video mulai
        introVideo.addEventListener("play", () => {
            introMusic.play().catch(() => {
                console.warn("Browser blokir autoplay musik, tunggu interaksi user.");
            });
        });

        // Selesai video
        introVideo.addEventListener("ended", endIntro);

        // Skip manual
        skipBtn.addEventListener("click", endIntro);
    }
});

