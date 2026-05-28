
const carousel = document.querySelector(".offers-carousel");

const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");

rightBtn.addEventListener("click", () => {
    carousel.scrollBy({
        left: 300,
        behavior: "smooth"
    });
});

leftBtn.addEventListener("click", () => {
    carousel.scrollBy({
        left: -300,
        behavior: "smooth"
    });
});