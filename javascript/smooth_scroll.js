// Inisialisasi Lenis dengan pengaturan yang lebih halus
const lenis = new Lenis({
    duration: 1.5, // lebih rendah biar tidak "ngerem mendadak"
    smoothWheel: true,
    smoothTouch: true,
    gestureDirection: 'vertical',
    normalizeWheel: true, // normalisasi wheel biar konsisten
    easing: (t) => 1 - Math.pow(1 - t, 3), // easing cubic untuk stop lebih mulus
});

// Loop animasi
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
