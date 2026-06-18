const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const result = document.getElementById("result");

let escapeCount = 0;

noBtn.addEventListener("mouseenter", () => {

    if (escapeCount < 10) {

        const maxX = window.innerWidth - 150;
        const maxY = window.innerHeight - 100;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = "fixed";
        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";

        escapeCount++;

    } else {

        noBtn.innerHTML = "Fine 😭";

        // Return button below YES button
        noBtn.style.position = "static";
    }
});

yesBtn.addEventListener("click", () => {

    result.innerHTML =
        "💖Could'nt say no, could you?😏💖";

    yesBtn.style.transform = "scale(1.2)";
});

noBtn.addEventListener("click", () => {

    if (escapeCount >= 10) {

        result.innerHTML =
            "JA KOTHA BOLBONA 😒";
    }
});