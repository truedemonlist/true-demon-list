document.querySelectorAll("#demons h1, #demons h3, #demons iframe").forEach((el, i) => {
    el.style.animationDelay = (i * 0.1) + "s";
});
