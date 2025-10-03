function selecionarEstilo() {
    let escolha = prompt(
        "Escolha seu estilo de filme favorito:\n" +
        "1 - Ação\n" +
        "2 - Comédia\n" +
        "3 - Drama\n" +
        "4 - Terror\n" +
        "5 - Ficção Científica\n" +
        "6 - Romance"
    );

    let resultado = document.getElementById("resultado");

    switch (escolha) {
        case "1":
            resultado.textContent = "Seu estilo de filme favorito é: Ação";
            break;
        case "2":
            resultado.textContent = "Seu estilo de filme favorito é: Comédia";
            break;
        case "3":
            resultado.textContent = "Seu estilo de filme favorito é: Drama";
            break;
        case "4":
            resultado.textContent = "Seu estilo de filme favorito é: Terror";
            break;
        case "5":
            resultado.textContent = "Seu estilo de filme favorito é: Ficção Científica";
            break;
        case "6":
            resultado.textContent = "Seu estilo de filme favorito é: Romance";
            break;
        default:
            resultado.textContent = "Opção inválida. Por favor, selecione um número de 1 a 6.";
    }
}
