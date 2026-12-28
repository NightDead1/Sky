const messages = [
"حتی توی شلوغ‌ترین شب‌ها، بودنت مثل یک نقطه‌ی روشنه.",

"بعضی آدم‌ها شبیه ستاره‌ان؛ از دور هم می‌تونن حال آسمون رو عوض کنن.",

"امیدوارم همیشه دلت به اندازه‌ی آسمون، جا برای آرزوهای قشنگ داشته باشه.",

" این ستاره کوچیک فقط یه چیز می‌گه: پاد نکش خوب نیست واست خخخ.",

"من موندم این همه زیبایی واست سنگینی نمیکنه؟",

"از بین تمام نقطه‌های این آسمون، این یکی هم به یاد تو روشنه."

];

const points = document.querySelectorAll(".star-point");

const counter = document.getElementById("counter");

const modal = document.getElementById("modal");

const modalText = document.getElementById("modalText");

const modalTitle = document.getElementById("modalTitle");

const ending = document.getElementById("ending");

const found = new Set();

function toPersian(number) {
return String(number).replace(
/\d/g,
d => "۰۱۲۳۴۵۶۷۸۹"[d]
);
}

function showMessage(index) {

if (!Number.isInteger(index) || !messages[index]) {
    return;
}

modalTitle.textContent =
    `ستاره‌ی شماره‌ی ${toPersian(index + 1)}`;

modalText.textContent = messages[index];

modal.classList.add("show");

modal.setAttribute("aria-hidden", "false");

found.add(index);

points[index].classList.add("found");

points[index].setAttribute("aria-pressed", "true");

counter.textContent = toPersian(found.size);

if (found.size === messages.length) {
    ending.hidden = false;
}

}

points.forEach(button => {

button.addEventListener("click", event => {

    event.preventDefault();

    const index = Number(button.dataset.star);

    showMessage(index);

});

});

function closeModal() {

modal.classList.remove("show");

modal.setAttribute("aria-hidden", "true");

}

document.getElementById("close").addEventListener(
"click",
closeModal
);

document.getElementById("ok").addEventListener(
"click",
closeModal
);

modal.addEventListener("click", event => {

if (event.target === modal) {
    closeModal();
}

});

document.addEventListener("keydown", event => {

if (event.key === "Escape") {
    closeModal();
}

});

document.getElementById("surprise").addEventListener(
"click",
() => {

    const index = Math.floor(
        Math.random() * messages.length
    );

    showMessage(index);

}

);

// Background stars

const canvas = document.getElementById("sky");

const ctx = canvas.getContext("2d");

let backgroundStars = [];

function resizeSky() {

const ratio = Math.min(
    window.devicePixelRatio || 1,
    2
);

canvas.width = innerWidth * ratio;

canvas.height = innerHeight * ratio;

ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

backgroundStars = Array.from(
    {
        length: Math.min(
            150,
            Math.floor(innerWidth / 4)
        )
    },

    () => ({
        x: Math.random() * innerWidth,

        y: Math.random() * innerHeight,

        r: Math.random() * 1.25 + .25,

        phase: Math.random() * Math.PI * 2
    })
);

}

function drawSky(time) {

ctx.clearRect(
    0,
    0,
    innerWidth,
    innerHeight
);

for (const star of backgroundStars) {

    const alpha =
        .25 +
        (Math.sin(time / 900 + star.phase) + 1) * .28;

    ctx.beginPath();

    ctx.arc(
        star.x,
        star.y,
        star.r,
        0,
        Math.PI * 2
    );

    ctx.fillStyle =
        `rgba(235,225,255,${alpha})`;

    ctx.fill();

}

requestAnimationFrame(drawSky);

}

window.addEventListener("resize", resizeSky);

resizeSky();

requestAnimationFrame(drawSky);
