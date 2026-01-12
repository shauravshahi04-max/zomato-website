const main = document.querySelector("main");

// Background parallax effect
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth) * 10;
    const y = (e.clientY / window.innerHeight) * 10;

    main.style.backgroundPosition = `${50 - x}% ${50 - y}%`;
});

// Input typing effect
const input = document.querySelector("main input");
const text = "Search for restaurant, cuisine or a dish";
let i = 0;

function typePlaceholder() {
    if (i < text.length) {
        input.placeholder += text.charAt(i);
        i++;
        setTimeout(typePlaceholder, 50);
    }
}

input.placeholder = "";
typePlaceholder();

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "0 15px 30px rgba(226,55,68,0.4)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
  });
});
