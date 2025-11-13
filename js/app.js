document.addEventListener('DOMContentLoaded', function() {
    const botaoAcao = document.getElementById('actionButton');
    const divResposta = document.getElementById('resposta');
    const inputNome = document.getElementById('userInput');

    botaoAcao.addEventListener('click', function() {
        const nome = inputNome.value.trim();
        if (nome === "") {
            divResposta.textContent = "Digite seu nome primeiro, jovem herói!";
        } else {
            divResposta.textContent = `vai la e mata um dragao pa nois meu chefe, ${nome} ⚔️`;
        }
    });
});
