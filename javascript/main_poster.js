const mainPoster = document.getElementById("mainPoster");
const posterBtns = document.querySelectorAll(".poster-btn");

posterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const img = btn.querySelector("img");
        if (img) {
            // Ganti src poster utama
            mainPoster.src = img.src;

            // Hapus class active dari semua tombol
            posterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Trigger animasi fade + slide
            mainPoster.classList.remove("fade-in"); // reset
            void mainPoster.offsetWidth; // reflow trick supaya animasi bisa diulang
            mainPoster.classList.add("fade-in");
        }
    });
});

// >>> optional: set default poster pertama
posterBtns[0].classList.add("active");
mainPoster.src = posterBtns[0].querySelector("img").src;
