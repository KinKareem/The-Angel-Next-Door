document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    hamburger.addEventListener("click", () => {
        if (navMenu.classList.contains("show")) {
            // Menu sedang terbuka → jalankan animasi closing
            navMenu.classList.add("closing");
            hamburger.classList.remove("active");
            hamburger.innerHTML = "&#9776;"; // balik ke hamburger

            // Setelah animasi selesai, hapus class
            setTimeout(() => {
                navMenu.classList.remove("show", "closing");
            }, 900); // sesuai total durasi animasi CSS
        } else {
            // Menu ditutup → buka
            navMenu.classList.add("show");
            hamburger.classList.add("active");
            hamburger.innerHTML = "&times;"; // jadi X
        }
    });

    // Klik link menu → close dengan animasi
    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("show")) {
                navMenu.classList.add("closing");
                hamburger.classList.remove("active");
                hamburger.innerHTML = "&#9776;";

                setTimeout(() => {
                    navMenu.classList.remove("show", "closing");
                }, 900);
            }
        });
    });
});
