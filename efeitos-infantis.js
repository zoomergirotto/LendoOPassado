
/* =====================================================
   LENDO O PASSADO — EFEITOS INFANTIS
===================================================== */

(() => {
    if (document.getElementById("efeitos-infantis")) return;

    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* CAMADA DOS EFEITOS */

    const camada = document.createElement("div");
    camada.id = "efeitos-infantis";
    camada.setAttribute("aria-hidden", "true");
    document.body.appendChild(camada);

    /* VAGALUMES */

    if (!movimentoReduzido) {
        for (let i = 0; i < 14; i++) {
            const luz = document.createElement("span");
            luz.className = "vagalume";

            luz.style.left = Math.random() * 100 + "%";
            luz.style.top = Math.random() * 100 + "%";
            luz.style.animationDelay = Math.random() * 4 + "s";
            luz.style.animationDuration = 2 + Math.random() * 3 + "s";

            camada.appendChild(luz);
        }

        /* BORBOLETAS */

        const borboletas = ["🦋", "🦋", "🦋"];

        borboletas.forEach((emoji, i) => {
            const borboleta = document.createElement("span");

            borboleta.className = "borboleta";
            borboleta.textContent = emoji;

            borboleta.style.top = (18 + i * 25) + "%";
            borboleta.style.animationDuration = (24 + i * 9) + "s";
            borboleta.style.animationDelay = (i * -10) + "s";

            camada.appendChild(borboleta);
        });
    }

    /* LIVRINHO MASCOTE */

    const mascote = document.createElement("div");
    mascote.id = "livrinho-mascote";

    mascote.innerHTML = `
        <div id="livrinho-fala" role="status" aria-live="polite">
            Oi! Que tal descobrir uma nova história hoje? 📖
        </div>

        <button
            id="livrinho-botao"
            type="button"
            aria-label="Conversar com o livrinho"
            aria-expanded="false"
            aria-controls="livrinho-fala"
        >
            📚
        </button>
    `;

    document.body.appendChild(mascote);

    const botao = document.getElementById("livrinho-botao");
    const fala = document.getElementById("livrinho-fala");

    const mensagens = [
        "Oi! Que tal descobrir uma nova história hoje? 📖",
        "Cada história guarda um pedacinho da nossa memória! 🧡",
        "Você já conheceu todas as histórias da biblioteca? 👀",
        "A imaginação pode levar você a qualquer lugar! ✨",
        "Compartilhe uma lembrança especial com a gente! 🌻",
        "Ler é embarcar em uma aventura sem sair do lugar! 🚀"
    ];

    let mensagemAtual = 0;

    botao.addEventListener("click", () => {
        const aberto = fala.classList.toggle("visivel");

        botao.setAttribute("aria-expanded", String(aberto));

        if (aberto) {
            fala.textContent = mensagens[mensagemAtual];

            mensagemAtual = (mensagemAtual + 1) % mensagens.length;
        }
    });

    /* ESTRELINHAS AO CLICAR */

    if (!movimentoReduzido) {
        document.addEventListener("click", (evento) => {
            if (
                evento.target.closest("#livrinho-mascote") ||
                evento.target.closest(".modal") ||
                evento.target.closest(".modal-backdrop")
            ) {
                return;
            }

            const particula = document.createElement("span");

            particula.className = "particula-magica";
            particula.textContent = ["✦", "✧", "⭐"][Math.floor(Math.random() * 3)];

            particula.style.left = evento.clientX + "px";
            particula.style.top = evento.clientY + "px";

            document.body.appendChild(particula);

            setTimeout(() => particula.remove(), 850);
        });
    }
})();
