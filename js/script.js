// Archive carousel for The Ohlone Renegade Report home page.
// Without JavaScript the covers show as a scrollable row (see style.css).
document.addEventListener("DOMContentLoaded", function () {
    var carousel = document.querySelector(".carousel");
    if (!carousel) return;

    var cards = Array.prototype.slice.call(carousel.querySelectorAll(".carousel-card"));
    var prevBtn = carousel.querySelector(".carousel-btn.prev");
    var nextBtn = carousel.querySelector(".carousel-btn.next");
    var positions = ["active", "prev", "next", "far-prev", "far-next"];
    var current = cards.length - 2; // start on the latest edition (Vol 2 Ed 3)

    function update() {
        var n = cards.length;
        cards.forEach(function (card, i) {
            positions.forEach(function (p) { card.classList.remove(p); });
            var offset = (i - current + n) % n;
            if (offset > n / 2) offset -= n;

            if (offset === 0) card.classList.add("active");
            else if (offset === -1) card.classList.add("prev");
            else if (offset === 1) card.classList.add("next");
            else if (offset === -2) card.classList.add("far-prev");
            else if (offset === 2) card.classList.add("far-next");

            // Only the centred cover can be focused or clicked
            card.setAttribute("tabindex", offset === 0 ? "0" : "-1");
            card.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
        });
    }

    function go(step) {
        current = (current + step + cards.length) % cards.length;
        update();
    }

    prevBtn.addEventListener("click", function () { go(-1); });
    nextBtn.addEventListener("click", function () { go(1); });

    carousel.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
    });

    // Simple swipe support for phones and tablets
    var startX = null;
    carousel.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener("touchend", function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        startX = null;
    });

    carousel.classList.add("is-ready");
    update();
});
