// ===== CUENTA REGRESIVA =====
// Festejo: 14 de febrero de 2027, 10:00 hs (hora de Argentina)
const weddingDate = new Date("2027-02-14T10:00:00-03:00").getTime();
const countdownEl = document.getElementById("countdown");
let countdown;

function updateCountdown() {
    const distance = weddingDate - Date.now();

    if (distance <= 0) {
        // Después de las 20 hs cambia el mensaje
        countdownEl.textContent = distance > -10 * 60 * 60 * 1000
            ? "¡Hoy es el gran día! 💍"
            : "¡Gracias por acompañarnos! 💍";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.textContent = days + "d " + hours + "h " + minutes + "m " + seconds + "s";
}

updateCountdown(); // se muestra de inmediato
countdown = setInterval(updateCountdown, 1000);

// ===== COPIAR ALIAS =====
document.querySelectorAll(".copy-btn[data-valor]").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const text = btn.dataset.valor;
        const original = btn.textContent;

        const done = function () {
            btn.textContent = "¡Copiado!";
            setTimeout(function () { btn.textContent = original; }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done);
        } else {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            done();
        }
    });
});

// ===== FOTOS: aparecen al bajar =====
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    reveals.forEach(function (el) { io.observe(el); });
} else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
}
