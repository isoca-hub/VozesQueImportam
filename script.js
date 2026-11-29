const formulario = document.getElementById("form-contato");
const statusForm = document.getElementById("status-form");
const botaoEnviar = formulario.querySelector(".btn-enviar");

formulario.addEventListener("submit", async function (event) {

  event.preventDefault();

  if (botaoEnviar.disabled) return;

  botaoEnviar.disabled = true;
  botaoEnviar.textContent = "ENVIANDO...";

  statusForm.textContent = "";

  const dados = new FormData(formulario);

  try {

    const resposta = await fetch(formulario.action, {
      method: "POST",
      body: dados,
      headers: {
        "Accept": "application/json"
      }
    });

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
    botaoEnviar.textContent = "ENVIAR MENSAGEM";

  }

});