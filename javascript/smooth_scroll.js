const lenis = new Lenis({
    duration: 3, // kehalusan (1 = normal, makin besar makin lambat)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easing halus
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
