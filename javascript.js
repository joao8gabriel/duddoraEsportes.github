/////////////////////////////////////////////////////////
// FUNÇÃO PARA MOSTRAR UMA MENSAGEM
/////////////////////////////////////////////////////////
alert("JavaScript carregado com sucesso!");

function avancar(id) {
    const carrossel = document.getElementById(id);

    carrossel.scrollBy({
        left: carrossel.clientWidth,
        behavior: 'smooth'
    });
}

function voltar(id) {
    const carrossel = document.getElementById(id);

    carrossel.scrollBy({
        left: -carrossel.clientWidth,
        behavior: 'smooth'
    });
}


function mostrarMensagem(produto){

    /////////////////////////////////////////////////////
    // ALTERE A MENSAGEM AQUI SE QUISER
    /////////////////////////////////////////////////////

    alert(
        "Você selecionou: " +
        produto +
        "\n\nEntre em contato para solicitar um orçamento."
    );
}