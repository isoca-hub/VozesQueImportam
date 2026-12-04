
const cardsInterativos =
  document.querySelectorAll(
    ".card-interativo, .tema-interativo"
  );

const overlay =
  document.getElementById("card-overlay");

const cardExpandido =
  document.getElementById("card-expandido");

const cardNum =
  document.getElementById("card-expandido-num");

const cardTexto =
  document.getElementById("card-expandido-texto");

const botaoFechar =
  document.getElementById("fechar-card");

const coresCards = [
  "#e62d91",
  "#16c5d2",
  "#48a34e",
  "#c69aff",
  "#c69aff",
  "#c69aff",
  "#c69aff"
];

const reduzirMovimento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let cardSelecionado = null;
let fechandoCard = false;

cardsInterativos.forEach((card, index) => {

  card.addEventListener("click", () => {

    if (overlay.open) return;

    cardSelecionado = card;

    const origem = card.getBoundingClientRect();

    const numero = card.querySelector(".num")
      ? card.querySelector(".num").textContent
      : "CONHEÇA OS TEMAS";

    const conteudo =
      card.querySelector(".conteudo-expandido").innerHTML;

    cardNum.textContent = numero;
    cardTexto.innerHTML = conteudo;

    cardTexto.querySelector("h3").id =
      "card-expandido-titulo";

    cardExpandido.style.setProperty(
      "--cor-card",
      coresCards[index]
    );

    document.body.classList.add("card-aberto");

    overlay.showModal();

    cardExpandido.scrollTop = 0;

    const destino =
      cardExpandido.getBoundingClientRect();

    const x =
      origem.left + origem.width / 2 -
      destino.left - destino.width / 2;

    const y =
      origem.top + origem.height / 2 -
      destino.top - destino.height / 2;

    const escalaX = origem.width / destino.width;
    const escalaY = origem.height / destino.height;

    if (!reduzirMovimento.matches) {

      cardExpandido.animate(
        [
          {
            transform:
              `translate(${x}px, ${y}px)
               scale(${escalaX}, ${escalaY})`,
            opacity: 0.65
          },
          {
            transform: "translate(0, 0) scale(1)",
            opacity: 1
          }
        ],
        {
          duration: 350,
          easing: "cubic-bezier(.2,.8,.2,1)"
        }
      );

    }

    botaoFechar.focus({ preventScroll: true });

  });

});

async function fecharCard() {

  if (!overlay.open || fechandoCard) return;

  fechandoCard = true;

  if (cardSelecionado && !reduzirMovimento.matches) {

    const origem =
      cardSelecionado.getBoundingClientRect();

    const destino =
      cardExpandido.getBoundingClientRect();

    const x =
      origem.left + origem.width / 2 -
      destino.left - destino.width / 2;

    const y =
      origem.top + origem.height / 2 -
      destino.top - destino.height / 2;

    const escalaX = origem.width / destino.width;
    const escalaY = origem.height / destino.height;

    const animacao = cardExpandido.animate(
      [
        {
          transform: "translate(0, 0) scale(1)",
          opacity: 1
        },
        {
          transform:
            `translate(${x}px, ${y}px)
             scale(${escalaX}, ${escalaY})`,
          opacity: 0
        }
      ],
      {
        duration: 250,
        easing: "ease-in",
        fill: "forwards"
      }
    );

    try {
      await animacao.finished;
    } catch (erro) {
    }

    overlay.close();
    animacao.cancel();

  } else {

    overlay.close();

  }

  document.body.classList.remove("card-aberto");

  if (cardSelecionado) {

    cardSelecionado
      .querySelector(".saiba-mais")
      .focus({ preventScroll: true });

  }

  cardSelecionado = null;
  fechandoCard = false;

}

botaoFechar.addEventListener("click", fecharCard);

overlay.addEventListener("click", (event) => {

  if (event.target === overlay) {

    fecharCard();

  }

});

overlay.addEventListener("cancel", (event) => {

  event.preventDefault();

  fecharCard();

});

const formulario =
  document.getElementById("form-contato");

const statusForm =
  document.getElementById("status-form");

if (formulario && statusForm) {

  const botaoEnviar =
    formulario.querySelector(".btn-enviar");

  formulario.addEventListener(
    "submit",
    async function (event) {

      event.preventDefault();

      if (botaoEnviar.disabled) return;

      botaoEnviar.disabled = true;
      botaoEnviar.textContent = "ENVIANDO...";

      statusForm.textContent = "";

      const dados = new FormData(formulario);

      try {

        const resposta = await fetch(
          formulario.action,
          {
            method: "POST",
            body: dados,
            headers: {
              "Accept": "application/json"
            }
          }
        );

        if (resposta.ok) {

          statusForm.textContent =
            "✓ Mensagem enviada com sucesso! Obrigado por compartilhar sua voz.";

          statusForm.style.color = "#4ade80";

          formulario.reset();

        } else {

          statusForm.textContent =
            "Não foi possível enviar sua mensagem. Tente novamente.";

          statusForm.style.color = "#ff6b81";

        }

      } catch (erro) {

        statusForm.textContent =
          "Erro de conexão. Verifique sua internet e tente novamente.";

        statusForm.style.color = "#ff6b81";

      } finally {

        botaoEnviar.disabled = false;

        botaoEnviar.textContent =
          "ENVIAR MENSAGEM";

      }

    }
  );

}
