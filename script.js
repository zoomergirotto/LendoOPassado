
/* =====================================================
   LENDO O PASSADO
   Sistema principal
   HTML + CSS + JavaScript
   Sem login, backend ou banco de dados
   Favoritos: LocalStorage
   Envio de histórias: FormSubmit
===================================================== */

"use strict";

/* =====================================================
   1. CONFIGURAÇÕES
===================================================== */

const CHAVES = {
    historias: "mp-historias",
    favoritos: "mp-favoritos"
};

/* =====================================================
   2. HISTÓRIAS INICIAIS
===================================================== */

const historiasIniciais = [
    {
        id: 7,
        title: "A força de uma mulher negra",
        category: "História",
        emoji: "✊🏿",
        cover: "cover-gold",
        time: "6 min",
        rating: 5,
        author: "Arthur Pires",
        description: "A trajetória de Dona Lazinha Bernardino de Jesus, símbolo de coragem, resistência negra e preservação da cultura afro-brasileira em Presidente Prudente.",
        body: `A FORÇA DE UMA MULHER NEGRA

Era uma vez uma mulher chamada Lazinha Bernardino de Jesus, carinhosamente conhecida como Dona Lazinha. Nascida em 20 de fevereiro de 1917, ela ficou conhecida por sua fé, coragem e generosidade. Ao longo de sua vida, tornou-se uma mulher de grande força, que enfrentava o preconceito e a discriminação e não permitia que o medo a impedisse de defender aquilo em que acreditava.

Aos 17 anos, Dona Lazinha chegou a Presidente Prudente, cidade onde construiu sua história e se tornou uma importante liderança comunitária.

Durante as décadas de 1930 e 1940, as manifestações religiosas de matriz africana enfrentavam forte repressão policial. Essas tradições, que carregavam a história, a fé e a cultura dos povos africanos, eram alvo de preconceito e discriminação.

Em um desses episódios, as autoridades policiais tentaram fechar o terreiro de Umbanda de Dona Lazinha. Diante da ameaça, ela tomou uma atitude que demonstrou toda a sua coragem: posicionou-se em frente à Tenda de Umbanda de São Jorge Guerreiro, ligada à representação de Ogum, e enfrentou a tentativa de fechamento do espaço.

Dona Lazinha permaneceu firme, defendendo seu território, sua fé e o direito de sua comunidade de preservar suas tradições. Sua resistência, somada à mobilização e à união popular, impediu que o terreiro fosse fechado naquele momento.

Sua história representa muito mais do que um ato de coragem individual. É um símbolo da resistência negra, da liberdade religiosa e da preservação da cultura afro-brasileira em Presidente Prudente.

Graças à sua luta e determinação, a Tenda de Umbanda de São Jorge Guerreiro consolidou-se como um importante marco da história das religiões de matriz africana na cidade.

Dona Lazinha deixou um legado de resistência: sua história mostra que preservar a própria cultura também é uma forma de lutar por respeito, memória e identidade.`
    },
    {
        id: 8,
        title: "Mulheres guerreiras",
        category: "História",
        emoji: "👩‍⚕️",
        cover: "cover-gold",
        time: "5 min",
        rating: 5,
        author: "Amanda",
        description: "A história de Maria Augusta Miranda e Gabriela Gianetti Godoy, duas mulheres prudentinas que participaram da Revolução Constitucionalista de 1932.",
        body: `MULHERES GUERREIRAS

Há mais de 90 anos, em Presidente Prudente, viveram duas mulheres muito corajosas: Maria Augusta Miranda e sua amiga Gabriela Gianetti Godoy. Em 1932, elas participaram de um momento importante da história brasileira: a Revolução Constitucionalista, movimento paulista contrário ao governo de Getúlio Vargas.

Maria era enfermeira e, quando o conflito começou, decidiu participar para ajudar as pessoas que precisassem de cuidados. Ela também convenceu sua amiga Gabriela a acompanhá-la.

As duas viviam em uma época em que as mulheres enfrentavam muitas limitações sociais e tinham pouco espaço para tomar suas próprias decisões. Mesmo diante dessas dificuldades, encontraram forças para participar daquele importante acontecimento histórico.

Durante o conflito, os combatentes paulistas precisaram de assistência. Maria e Gabriela dedicaram seus esforços aos cuidados dos feridos, realizando curativos e ajudando a retirar pessoas das áreas de perigo.

Com coragem e dedicação, elas demonstraram que a participação das mulheres na história vai muito além dos papéis que a sociedade costumava permitir.

Maria e Gabriela mostraram que coragem também significa ajudar quem precisa, defender aquilo em que se acredita e lutar por um espaço na sociedade.

Hoje, suas histórias nos ajudam a lembrar que as mulheres prudentinas também fizeram parte dos acontecimentos que marcaram o ano de 1932.`
    },
    {
        id: 9,
        title: "Relâmpago e o campo",
        category: "Natureza",
        emoji: "🐎",
        cover: "cover-nature",
        time: "5 min",
        rating: 4.9,
        author: "Leonardo",
        description: "Um jovem cavalo de Presidente Prudente descobre que a bondade vale mais do que qualquer medalha.",
        body: `RELÂMPAGO E O CAMPO

Em uma fazenda nos arredores de Presidente Prudente, chamada Fazenda Quarto de Milha, conhecida por criar cavalos velozes, vivia Relâmpago, um jovem cavalo da raça Quarto de Milha.

Desde pequeno, ele gostava de correr pelos campos, passar por baixo das árvores e galopar ao lado das cercas de madeira. O que mais gostava era sentir o vento em sua crina.

Certo dia, a fazenda se preparou para uma grande corrida entre os cavalos da região. Relâmpago ficou muito animado e passou vários dias se preparando.

Na manhã da competição, o céu estava azul e o sol brilhava forte. Os cavalos foram posicionados lado a lado no início da pista.

Quando a corrida começou, Relâmpago disparou. Seus cascos levantavam poeira enquanto ele corria cada vez mais rápido.

No meio do percurso, uma forte ventania derrubou parte da cerca. Um pequeno potrinho, que era novato na competição, assustou-se e saiu correndo para fora da pista.

Relâmpago percebeu o perigo e tomou uma decisão: abandonou a corrida e foi atrás do potrinho. Com muito cuidado, conseguiu conduzi-lo de volta para uma área segura.

Quando retornou à pista, todos os outros cavalos já haviam terminado a competição. Relâmpago não conquistou a medalha de primeiro lugar, mas recebeu algo muito mais importante: o reconhecimento de todos por sua coragem.

Depois daquele dia, continuou correndo pelos campos de Presidente Prudente, sempre veloz, forte e feliz, mas agora com um novo companheiro.

Assim, Relâmpago aprendeu que um coração bondoso pode ser ainda mais importante do que uma medalha de ouro.`
    },
    {
        id: 10,
        title: "A Trilha de Ari",
        category: "História",
        emoji: "🌿",
        cover: "cover-nature",
        time: "5 min",
        rating: 5,
        author: "Ana Lara",
        description: "Uma menina indígena e seu avô preservam as lembranças dos povos originários que viveram na região de Presidente Prudente.",
        body: `A TRILHA DE ARI

Há muitos anos, antes de as ruas de Presidente Prudente existirem, a região era coberta por matas e rios, onde povos indígenas, entre eles os Kaingang e os Guarani, construíam suas histórias e mantinham suas relações com a natureza.

A pequena Ari adorava explorar essas florestas ao lado de seu avô, que a ensinava que aquelas trilhas antigas carregavam a memória e as experiências de seus antepassados.

Em suas caminhadas, Ari aprendia sobre os conhecimentos, os costumes e as tradições de seu povo. Seu avô explicava que diferentes comunidades indígenas possuíam suas próprias línguas, formas de organização e maneiras de se relacionar com a floresta.

Com o passar do tempo, a ocupação da região se intensificou. A abertura de fazendas e a expansão das atividades humanas provocaram a derrubada de matas e conflitos, afetando profundamente os povos indígenas e seus territórios.

Ari ficava triste ao observar as transformações, mas seu avô a confortava dizendo que, mesmo que a paisagem mudasse, ninguém poderia apagar a história e as raízes de seu povo.

As décadas passaram e a transformação da região se consolidou. A Vila Goulart surgiu em 1917 e o município de Presidente Prudente foi oficialmente criado em 1921.

A cidade cresceu e se modernizou, mas o solo continuou guardando as marcas do passado.

Hoje, olhar para Presidente Prudente também significa reconhecer a presença e a história dos povos indígenas que viveram na região. Suas memórias, culturas e contribuições merecem ser respeitadas e preservadas.

A trilha de Ari nos ensina que conhecer o passado é também reconhecer aqueles que vieram antes de nós.`
    },
    {
        id: 11,
        title: "A ferrovia fantasma",
        category: "Cidade",
        emoji: "🚂",
        cover: "cover-city",
        time: "7 min",
        rating: 4.9,
        author: "Heitor",
        description: "Um maquinista encontra uma figura misteriosa na antiga ferrovia de Presidente Prudente e descobre uma lenda assustadora.",
        body: `A FERROVIA FANTASMA

No início dos anos 1990, em uma noite comum na estação ferroviária de Presidente Prudente, o movimento já não era o mesmo de antigamente. A ferrovia, que antes transportava passageiros, passou a ser utilizada principalmente para o transporte de produtos como café, milho e soja.

Certa noite, um maquinista chamado Júlio chegou ao fim de seu expediente. Ele havia realizado uma entrega de café, partindo de Presidente Prudente em direção ao Porto de Santos.

Ao retornar à cidade, decidiu guardar o trem na estação. Já eram aproximadamente 23h30, e os trilhos estavam vazios. Não havia quase ninguém por perto.

Entretanto, Júlio percebeu a presença de um homem estranho, vestido com um terno preto. A figura acenava de maneira misteriosa, sem dizer uma palavra.

Quando o maquinista desviou os olhos por alguns instantes, o homem simplesmente desapareceu.

Júlio decidiu ignorar o acontecimento, imaginando que talvez estivesse apenas cansado depois de tantas horas de trabalho.

Na semana seguinte, ele voltou à estação para realizar outra viagem, dessa vez com destino a São Paulo. Eram aproximadamente oito horas da manhã, e a ferrovia estava um pouco mais movimentada.

Quando estava prestes a partir, Júlio avistou novamente o homem misterioso em um canto da estação. A figura parecia cumprimentá-lo mais uma vez.

Porém, como o trem já estava em movimento, o maquinista não conseguiu investigar quem era aquele homem.

Quinze dias depois, Júlio retornou a Presidente Prudente. Dessa vez, chegou por volta das 23 horas e decidiu esperar pelo misterioso visitante.

Quando o relógio marcou 23h30, ele finalmente avistou a figura de costas, olhando para os trilhos.

Júlio se aproximou para confrontá-lo, mas, ao tentar tocá-lo, sua mão atravessou o corpo do homem, como se ele não fosse real.

Assustado, o maquinista deixou a estação e voltou para casa.

No dia seguinte, contou o acontecimento aos colegas de trabalho. Nenhum deles dizia conhecer o homem misterioso.

Entretanto, um funcionário chamado Willian, que trabalhava na ferrovia havia muitos anos, ouviu a conversa e revelou uma antiga história.

Segundo ele, existia um antigo gerente da estação que vivia praticamente no trabalho. Com a diminuição da atividade ferroviária, o homem perdeu o emprego e passou por dificuldades. Depois disso, desapareceu e nunca mais foi visto.

Desde então, algumas pessoas afirmavam ter visto uma figura vestida de terno preto acenando para os trens.

E assim nasceu a lenda da ferrovia fantasma de Presidente Prudente. Até hoje, dizem que, em determinadas noites, o misterioso homem continua esperando pelos trens que passam pelos antigos trilhos.`
    },

    {
        id: 12,
        title: "Cine Prudente: O Cinema que Marcou Gerações",
        category: "Cidade",
        emoji: "🎬",
        cover: "cover-city",
        time: "5 min",
        rating: 5,
        author: "Matheus Hideki",
        description: "Uma viagem ao passado de Presidente Prudente, relembrando o Cine Prudente e a lição que o pequeno José aprendeu sobre responsabilidade e família.",
        body: `CINE PRUDENTE: O CINEMA QUE MARCOU GERAÇÕES

Em 1978, no auge das grandes salas de rua de Presidente Prudente, o pequeno José tinha um grande desejo: conhecer o Cine Prudente. Localizado na tradicional Avenida Washington Luiz, o cinema era um lugar mágico, famoso pelas sessões de filmes, pelo cheirinho de pipoca e pelas tradicionais balas de leite e café.

Naquele dia, porém, José havia se comportado mal e se recusado a ajudar em casa. Como castigo, seus pais decidiram que ele ficaria em casa.

Teimoso e muito ansioso para ir ao cinema, José esperou o momento certo, pulou a janela do quarto e fugiu.

Ao chegar ao Cine Prudente, ficou encantado com o lugar. Tudo parecia ainda mais bonito do que imaginava. Mas, assim que as luzes se apagaram e o filme começou, um aperto surgiu em seu peito.

José não conseguia aproveitar a sessão. Sentia-se triste por ter desobedecido aos pais e preocupado por ter fugido de casa.

Quando o filme terminou, o menino contou ao funcionário da entrada o que havia acontecido. O homem percebeu seu arrependimento e mostrou que, por mais mágico que fosse o cinema, nenhuma diversão era completa quando o coração estava cheio de culpa.

José entendeu a lição. Voltou correndo para casa, decidido a pedir perdão aos pais e fazer a coisa certa.

Naquele dia, ele aprendeu que reconhecer os próprios erros e estar em paz com a família também fazia parte de crescer.`
    }

];
/* =====================================================
   IMAGENS DAS HISTÓRIAS
===================================================== */

const imagensHistorias = {
    7: {
        capa: "imagens/A força de uma mulher negra/capa.jpg",
        ilustracoes: [
            "imagens/A força de uma mulher negra/Ilustração 1.jpg",
            "imagens/A força de uma mulher negra/Ilustração 2.png",
            "imagens/A força de uma mulher negra/ilutração 3.png",
            "imagens/A força de uma mulher negra/ilustração 4.png",
            "imagens/A força de uma mulher negra/ilutração 5.png"
        ]
    },

    8: {
        capa: "imagens/Conto de mulheres guerreiras/capa.png",
        ilustracoes: [
            "imagens/Conto de mulheres guerreiras/ilustração 1.jpg",
            "imagens/Conto de mulheres guerreiras/ilustração 2.jpg",
            "imagens/Conto de mulheres guerreiras/ilustração3.jpg",
            "imagens/Conto de mulheres guerreiras/ilustração 4.jpg",
            "imagens/Conto de mulheres guerreiras/ilustração 5.jpg"
        ]
    },

    9: {
        capa: "imagens/Conto de Relâmpago e o campo/capa.png",
        ilustracoes: [
            "imagens/Conto de Relâmpago e o campo/ilustração 1.png",
            "imagens/Conto de Relâmpago e o campo/ilustração 2.jpg",
            "imagens/Conto de Relâmpago e o campo/ilustração 3.jpg",
            "imagens/Conto de Relâmpago e o campo/ilustração 4.jpg",
            "imagens/Conto de Relâmpago e o campo/ilustração 5.jpg"
        ]
    },

    10: {
        capa: "imagens/trilha de ari/capa.png",
        ilustracoes: [
            "imagens/trilha de ari/cena 1.png",
            "imagens/trilha de ari/cena 2.png",
            "imagens/trilha de ari/cena 3.png",
            "imagens/trilha de ari/cena 4.jpg"
        ]
    },

    11: {
        capa: "imagens/ferrovia fantasma/capa.png",
        ilustracoes: [
            "imagens/ferrovia fantasma/cena 1.png",
            "imagens/ferrovia fantasma/cena 2.png",
            "imagens/ferrovia fantasma/cena 3.png",
            "imagens/ferrovia fantasma/cena 4.png",
            "imagens/ferrovia fantasma/cena 5.png",
            "imagens/ferrovia fantasma/cena 6.png"
        ]
    },

    12: {
        capa: "imagens/cinema/capa.png",
        ilustracoes: [
            "imagens/cinema/cena 1 cinema.png",
            "imagens/cinema/cena 2 cinema.png",
            "imagens/cinema/cena 3 cinema.png",
            "imagens/cinema/cena 4 cinema.png",
            "imagens/cinema/cena 5 cinema.png",
            "imagens/cinema/cena 6 cinema.png"
        ]
    }

};
/* =====================================================
   3. ELEMENTOS DO HTML
===================================================== */

const grid = document.getElementById("storyGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");

const backdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const toastEl = document.getElementById("toast");

let selectedCategory = "Todas";
let favoritesOnly = false;
let toastTimer;

/* =====================================================
   4. ARMAZENAMENTO
===================================================== */

function carregar(chave, padrao) {
    try {
        const dados = localStorage.getItem(chave);
        return dados ? JSON.parse(dados) : padrao;
    } catch {
        return padrao;
    }
}

function salvar(chave, dados) {
    try {
        localStorage.setItem(chave, JSON.stringify(dados));
    } catch {
        mostrarToast("Não foi possível salvar neste navegador.");
    }
}

function obterHistorias() {
    const historiasSalvas = carregar(CHAVES.historias, null);

    if (!Array.isArray(historiasSalvas)) {
        salvar(CHAVES.historias, historiasIniciais);
        return historiasIniciais;
    }

    // Remove os seis textos de demonstração que existiam anteriormente.
    // A história "A força de uma mulher negra" (id 7) é preservada.
    const historiasValidas = historiasSalvas.filter(
        historia => ![1, 2, 3, 4, 5, 6].includes(Number(historia.id))
    );

    const idsExistentes = new Set(
        historiasValidas.map(historia => Number(historia.id))
    );

    const novasHistorias = historiasIniciais.filter(
        historia => !idsExistentes.has(Number(historia.id))
    );

    const atualizadas = [...historiasValidas, ...novasHistorias];

    // Persiste a limpeza e inclui histórias iniciais que ainda não existiam.
    if (
        historiasValidas.length !== historiasSalvas.length ||
        novasHistorias.length > 0
    ) {
        salvar(CHAVES.historias, atualizadas);
    }

    return atualizadas;
}

function obterFavoritos() {
    const favoritos = carregar(CHAVES.favoritos, []);

    // Compatibilidade com o formato antigo de favoritos
    return Array.isArray(favoritos) ? favoritos : [];
}

/* =====================================================
   5. FUNÇÕES GERAIS
===================================================== */

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function mostrarToast(mensagem) {
    if (!toastEl) return;

    toastEl.textContent = mensagem;
    toastEl.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toastEl.classList.remove("show");
    }, 3000);
}

function abrirModal(html) {
    if (!backdrop || !modalContent) return;

    modalContent.innerHTML = html;
    backdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function fecharModal() {
    if (!backdrop) return;

    backdrop.classList.add("hidden");
    document.body.style.overflow = "";
}

function obterHistoria(id) {
    return obterHistorias().find(
        historia => Number(historia.id) === Number(id)
    );
}

function emojiCategoria(categoria) {
    const emojis = {
        Cidade: "🏘️",
        Natureza: "🌳",
        Família: "👵",
        Imaginação: "🚀",
        História: "📜"
    };

    return emojis[categoria] || "📚";
}

function obterCapa(categoria) {
    const capas = {
        Cidade: "cover-city",
        Natureza: "cover-nature",
        Família: "cover-family",
        Imaginação: "cover-imagination",
        História: "cover-gold"
    };

    return capas[categoria] || "cover-city";
}

/* =====================================================
   6. BIBLIOTECA E PESQUISA
===================================================== */


function renderizarHistorias() {
    if (!grid || !searchInput || !emptyState) return;

    const historias = obterHistorias();
    const favoritos = obterFavoritos();

    const busca = searchInput.value
        .trim()
        .toLocaleLowerCase("pt-BR");

    const filtradas = historias.filter(historia => {
        const texto = [
            historia.title,
            historia.description,
            historia.category,
            historia.author,
            historia.body
        ].join(" ").toLocaleLowerCase("pt-BR");

        const correspondeBusca = texto.includes(busca);

        const correspondeCategoria =
            selectedCategory === "Todas" ||
            historia.category === selectedCategory;

        const correspondeFavorito =
            !favoritesOnly || favoritos.includes(historia.id);

        return correspondeBusca &&
            correspondeCategoria &&
            correspondeFavorito;
    });

    grid.innerHTML = filtradas.map(historia => {
        const favorito = favoritos.includes(historia.id);

        return `
            <article class="story-card">

                <div class="story-cover ${imagensHistorias[historia.id] ? "story-cover-image" : escaparHTML(historia.cover || obterCapa(historia.category))}">

    ${
        imagensHistorias[historia.id]?.capa
            ? `
                <img
                    src="${escaparHTML(imagensHistorias[historia.id].capa)}"
                    alt="Capa de ${escaparHTML(historia.title)}"
                    loading="lazy"
                >
            `
            : `
                <span class="cover-emoji">
                    ${escaparHTML(historia.emoji || emojiCategoria(historia.category))}
                </span>
            `
    }

</div>

                <div class="card-content">

                    <div class="card-top">
                        <span class="category-tag">
                            ${emojiCategoria(historia.category)}
                            ${escaparHTML(historia.category)}
                        </span>

                        <span class="read-time">
                            ⏱ ${escaparHTML(historia.time || "5 min")}
                        </span>
                    </div>

                    <h3>${escaparHTML(historia.title)}</h3>

                    <div class="story-author">
                        <span aria-hidden="true">✍️</span>
                        <span>Por: ${escaparHTML(historia.author || "Autor não informado")}</span>
                    </div>

                    <p>${escaparHTML(historia.description)}</p>

                    <div class="card-bottom">

                        <button
                            class="read-link"
                            data-read="${Number(historia.id)}"
                        >
                            Ler história →
                        </button>

                        <div class="card-actions">

                            <span class="rating-mini">
                                ⭐ ${Number(historia.rating || 0).toFixed(1)}
                            </span>

                            <button
                                class="icon-button ${favorito ? "saved" : ""}"
                                data-fav="${Number(historia.id)}"
                                aria-label="${favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
                            >
                                ${favorito ? "♥" : "♡"}
                            </button>

                        </div>

                    </div>

                </div>
            </article>
        `;
    }).join("");

    const vazio = filtradas.length === 0;

    emptyState.classList.toggle("hidden", !vazio);
    grid.classList.toggle("hidden", vazio);

    const botaoFavoritos = document.getElementById("showFavorites");

    if (botaoFavoritos) {
        botaoFavoritos.textContent = favoritesOnly
            ? "📚 Ver todas as histórias"
            : "♡ Ver meus favoritos";
    }
}

/* =====================================================
   7. FAVORITOS
===================================================== */

function alternarFavorito(id) {
    const favoritos = obterFavoritos();
    const existe = favoritos.includes(id);

    const atualizados = existe
        ? favoritos.filter(item => item !== id)
        : [...favoritos, id];

    salvar(CHAVES.favoritos, atualizados);

    renderizarHistorias();

    mostrarToast(
        existe
            ? "História removida dos favoritos."
            : "História adicionada aos favoritos! ❤️"
    );
}

function mostrarFavoritos() {
    favoritesOnly = !favoritesOnly;

    renderizarHistorias();

    document.getElementById("biblioteca")?.scrollIntoView({
        behavior: "smooth"
    });
}

/* =====================================================
   8. LEITURA DAS HISTÓRIAS
===================================================== */
function criarLeituraIlustrada(historia) {
    const imagens = imagensHistorias[historia.id];

    if (!historia.body) return "";

    // Separa o texto em parágrafos.
    const paragrafos = historia.body
        .split(/\n\s*\n/)
        .map(paragrafo => paragrafo.trim())
        .filter(Boolean);

    // Remove o título repetido do começo do texto.
    if (
        paragrafos.length &&
        paragrafos[0].toLocaleLowerCase("pt-BR") ===
        historia.title.toLocaleLowerCase("pt-BR")
    ) {
        paragrafos.shift();
    }

    if (!imagens || !imagens.ilustracoes.length) {
        return `
            <div class="reader-text">
                ${paragrafos.map(p => `<p>${escaparHTML(p)}</p>`).join("")}
            </div>
        `;
    }

    const totalParagrafos = paragrafos.length;
    const totalImagens = imagens.ilustracoes.length;

    // Define em quais pontos as ilustrações vão aparecer.
    const posicoes = imagens.ilustracoes.map((imagem, indice) => {
        return Math.floor(
            ((indice + 1) * totalParagrafos) / (totalImagens + 1)
        );
    });

    let conteudo = "";
    let indiceImagem = 0;

    paragrafos.forEach((paragrafo, indice) => {
        conteudo += `
            <p class="reader-paragraph">
                ${escaparHTML(paragrafo)}
            </p>
        `;

        if (
            indiceImagem < totalImagens &&
            indice === posicoes[indiceImagem]
        ) {
            const caminho = imagens.ilustracoes[indiceImagem];

          conteudo += `
    <figure class="reader-illustration">
        <img
            src="${escaparHTML(caminho)}"
            alt="Ilustração ${indiceImagem + 1} de ${escaparHTML(historia.title)}"
            loading="lazy"
        >
    </figure>
`;

            indiceImagem++;
        }
    });

    return `<div class="reader-text">${conteudo}</div>`;
}
function abrirHistoria(id) {
    const historia = obterHistoria(id);

    if (!historia) return;

    const favorito = obterFavoritos().includes(historia.id);
    const imagens = imagensHistorias[historia.id];

    const capa = imagens?.capa || null;

    abrirModal(`
        <div class="story-reader">

            <div class="reader-heading">
                <span class="eyebrow">📖 Hora da leitura</span>

                <h2 id="modalTitle">
                    ${escaparHTML(historia.title)}
                </h2>

                <div class="reader-meta">
                    <span>
                        ${emojiCategoria(historia.category)}
                        ${escaparHTML(historia.category)}
                    </span>

                    <span>
                        ⏱ ${escaparHTML(historia.time || "5 min")}
                    </span>

                    <span>
                        ✍️ ${escaparHTML(historia.author || "Autor não informado")}
                    </span>
                </div>
            </div>

            <div class="reader-introduction">
                <span class="reader-intro-label">UMA HISTÓRIA PARA RECORDAR</span>

                <p>${escaparHTML(historia.description)}</p>
            </div>

            ${criarLeituraIlustrada(historia)}

            <div class="reader-ending">
                <span>✦</span>
                <p>Fim da história</p>
                <span>✦</span>
            </div>

            <div class="reader-actions">

                <button class="btn btn-primary" id="readerFav">
                    ${favorito ? "♥ Salvo nos favoritos" : "♡ Salvar nos favoritos"}
                </button>

                <button class="btn btn-outline" id="shareStory">
                    ↗ Compartilhar
                </button>

            </div>

        </div>
    `);

    document.getElementById("readerFav").onclick = () => {
        alternarFavorito(historia.id);
        abrirHistoria(historia.id);
    };

    document.getElementById("shareStory").onclick = async () => {
        const texto = `Conheça "${historia.title}" no Lendo o passado!`;

        try {
            if (navigator.share) {
                await navigator.share({
                    title: historia.title,
                    text: texto
                });
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(texto);
                mostrarToast("Texto copiado!");
            } else {
                mostrarToast("Compartilhamento indisponível neste navegador.");
            }
        } catch (erro) {
            if (erro.name !== "AbortError") {
                mostrarToast("Não foi possível compartilhar.");
            }
        }
    };
}
/* =====================================================
   9. ENVIO DE HISTÓRIAS POR E-MAIL
===================================================== */

function abrirPublicacao() {
    abrirModal(`
        <div class="publish-reader">

            <span class="eyebrow">
                ✍️ Sua história merece ser ouvida
            </span>

            <h2 id="modalTitle">
                Compartilhe uma memória
            </h2>

            <p>
                Envie uma história, lembrança ou conto para fazer parte
                do acervo do Lendo o passado.
            </p>

            <form
                id="publishForm"
                class="form-stack"
                action="https://formsubmit.co/bf46e1f8456fbc3415f04f5dc0727139"
                method="POST"
                target="_blank">

                <input type="hidden" name="_subject"
                    value="Nova contribuição - Lendo o passado">

                <input type="hidden" name="_template" value="table">

                <input type="hidden" name="_captcha" value="true">

                <input type="text" name="_honey"
                    style="display:none">

                <label class="form-field">
                    Título da história

                    <input
                        name="Título"
                        maxlength="70"
                        placeholder="Ex.: Uma tarde na praça"
                        required>
                </label>

                <label class="form-field">
                    Tema

                    <select name="Tema" required>
                        <option value="Cidade">Nossa cidade</option>
                        <option value="Natureza">Natureza</option>
                        <option value="Família">Família</option>
                        <option value="Imaginação">Imaginação</option>
                        <option value="História">História e memória</option>
                    </select>
                </label>

                <label class="form-field">
                    Como gostaria de ser identificado?
                    <span>(Apelido opcional)</span>

                    <input
                        name="Apelido"
                        maxlength="24"
                        placeholder="Ex.: Leitor da cidade">
                </label>

                <label class="form-field">
                    Apresentação da história

                    <textarea
                        name="Descrição"
                        maxlength="180"
                        placeholder="Apresente sua história em poucas palavras."
                        required></textarea>
                </label>

                <label class="form-field">
                    Sua história

                    <textarea
                        name="História"
                        maxlength="5000"
                        rows="8"
                        placeholder="Era uma vez..."
                        required></textarea>
                </label>

                <p class="form-note">
                    O envio não significa publicação automática.
                    As contribuições serão analisadas antes de aparecer
                    no site. Não inclua endereço, telefone, senhas ou
                    informações particulares suas ou de outras pessoas.
                </p>

                <label class="consent-field">
                    <input type="checkbox" name="Autorização"
                        value="Autorizo a análise editorial da contribuição"
                        required>

                    <span>
                        Autorizo que minha contribuição seja analisada
                        pela equipe do Lendo o passado e, se aprovada,
                        publicada no site.
                    </span>
                </label>

                <button class="btn btn-primary" type="submit">
                    Enviar contribuição
                </button>

            </form>

        </div>
    `);
}

/* =====================================================
   10. RECOMENDAÇÃO ALEATÓRIA
===================================================== */

function recomendarHistoria() {
    const historias = obterHistorias();

    if (!historias.length) {
        mostrarToast("Ainda não existem histórias disponíveis.");
        return;
    }

    const aleatoria = historias[
        Math.floor(Math.random() * historias.length)
    ];

    abrirHistoria(aleatoria.id);
}
/* =====================================================
   SELEÇÃO E SINCRONIZAÇÃO DAS CATEGORIAS
===================================================== */

function selecionarCategoria(categoria) {
    const categoriasValidas = [
        "Todas",
        "Cidade",
        "Natureza",
        "Família",
        "Imaginação",
        "História"
    ];

    if (!categoriasValidas.includes(categoria)) {
        categoria = "Todas";
    }

    selectedCategory = categoria;

    if (categoryFilter) {
        categoryFilter.value = categoria;
    }

    document.querySelectorAll("#filterChips [data-category]")
        .forEach(chip => {
            const selecionado = chip.dataset.category === categoria;

            chip.classList.toggle("active", selecionado);
            chip.setAttribute("aria-pressed", String(selecionado));
        });

    renderizarHistorias();
}
/* =====================================================
   11. EVENTOS DA INTERFACE
===================================================== */

// Pesquisa
searchInput?.addEventListener("input", renderizarHistorias);

// Limpar pesquisa
document.getElementById("clearSearch")?.addEventListener("click", () => {
    if (searchInput) {
        searchInput.value = "";
        renderizarHistorias();
        searchInput.focus();
    }
});

// Filtro por categoria
categoryFilter?.addEventListener("change", () => {
    selecionarCategoria(categoryFilter.value);
});

// Categorias rápidas
document.getElementById("filterChips")?.addEventListener("click", evento => {
    const chip = evento.target.closest("[data-category]");

    if (chip) {
        selecionarCategoria(chip.dataset.category);
    }
});

// Favoritos
document.getElementById("showFavorites")?.addEventListener(
    "click",
    mostrarFavoritos
);

// Reiniciar filtros
document.getElementById("resetFilters")?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";

    favoritesOnly = false;
    selecionarCategoria("Todas");
});

// Clique em histórias e favoritos
document.addEventListener("click", evento => {
    const leitura = evento.target.closest("[data-read]");
    const favorito = evento.target.closest("[data-fav]");

    if (leitura) {
        abrirHistoria(leitura.dataset.read);
        return;
    }

    if (favorito) {
        alternarFavorito(Number(favorito.dataset.fav));
    }
});

// História surpresa
document.getElementById("surpriseMe")?.addEventListener(
    "click",
    recomendarHistoria
);

// Abrir publicação
document.getElementById("openPublish")?.addEventListener(
    "click",
    abrirPublicacao
);

// Fechar modal
document.getElementById("closeModal")?.addEventListener(
    "click",
    fecharModal
);

backdrop?.addEventListener("click", evento => {
    if (evento.target === backdrop) {
        fecharModal();
    }
});

// Fechar com Escape
document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        fecharModal();
    }
});

// Menu mobile
document.getElementById("menuToggle")?.addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    const botao = document.getElementById("menuToggle");

    if (!nav || !botao) return;

    const aberto = nav.classList.toggle("open");

    botao.setAttribute("aria-expanded", String(aberto));
});

// Fechar menu ao clicar em um link
document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("mainNav")?.classList.remove("open");

        document.getElementById("menuToggle")
            ?.setAttribute("aria-expanded", "false");
    });
});

/* =====================================================
   12. EFEITO DELICADO NO CURSOR
===================================================== */

function iniciarEfeitoDoMouse() {
    // Respeita dispositivos sem mouse e usuários que preferem menos movimento.
    const possuiMouse = window.matchMedia("(pointer: fine)").matches;
    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!possuiMouse || movimentoReduzido) return;

    let ultimoBrilho = 0;

    document.addEventListener("pointermove", evento => {
        const agora = Date.now();

        // Evita criar elementos em excesso durante o movimento do cursor.
        if (agora - ultimoBrilho < 40) return;
        ultimoBrilho = agora;

        const brilho = document.createElement("span");
        brilho.className = "mouse-sparkle";
        brilho.setAttribute("aria-hidden", "true");
        brilho.textContent = ["✦", "✧", "✨", "✦"][
    Math.floor(Math.random() * 4)
];

        brilho.style.left = `${evento.clientX}px`;
        brilho.style.top = `${evento.clientY}px`;

        document.body.appendChild(brilho);

        setTimeout(() => brilho.remove(), 700);
    }, { passive: true });
}

/* =====================================================
   13. INICIALIZAÇÃO
===================================================== */

function iniciarPlataforma() {
    obterHistorias();
    renderizarHistorias();
    iniciarEfeitoDoMouse();

    console.log("📚 Lendo o passado iniciado com sucesso!");
    console.log(`📖 Total de histórias iniciais: ${historiasIniciais.length}`);
}

iniciarPlataforma();
