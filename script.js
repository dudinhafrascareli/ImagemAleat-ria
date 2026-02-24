const imagem = document.getElementById('imagem');

function mudarImagem() {
    const imagens = [
        "imagens/01.jpg",
        "imagens/02.jpg",
        "imagens/05.jpg",
        "imagens/06.jpg",
        "imagens/08.jpg",
        "imagens/09.jpg",
        "imagens/11.jpg",
        "imagens/14.jpg",
        "imagens/15.jpg",
    ];

        const frases = [
        "Bom dia, Bolsonaro!",
        "Boa tarde, Bolsonaro e Trump!",
        "Boa noite, Lulinha!",
        "Se acalmem meninos!",
        "Trump gatinho!",
        "Trump cowboy!",
        "Kim Jong-un é o melhor presidente do mundo!",
        "Encontrinho!",
        "Os ++ se divertindo!"
    ];

    const imagem = document.getElementById('imagem');
    const frase = document.getElementById('frase');

    let indice = Math.floor(Math.random() * imagens.length);
    
    imagem.src = imagens[indice];
    frase.innerHTML = frases[indice];
}

function mudarFrase() {
    const frases = [
        "Bom dia, Bolsonaro!",
        "Boa tarde, Bolsonaro e Trump!",
        "Lulinha!",
        "Se acalmem meninos!",
        "Trump gatinho!",
        "Trump cowboy!",
        "Kim Jong-un é o melhor presidente do mundo!",
        "Encontrinho!",
        "Os ++ se divertindo!"
    ];
    const indice = Math.floor(Math.random() * frases.length);
    document.getElementById("frase").textContent = frases[indice];
}

function mudarFundo() {
    const fundos = [
        "rgb(255, 102, 207)",
        "rgb(255, 0, 0)",
        "rgb(0, 255, 0)",
        "rgb(0, 0, 255)",
    ];
    const indice = Math.floor(Math.random() * fundos.length);
    document.body.style.backgroundColor = fundos[indice];
}

function mudarBorda() {
    const bordas = [
        "5px solid rgb(255, 250, 102)",
        "5px solid rgb(255, 140, 0)",
        "5px solid rgb(255, 0, 0)",
        "5px solid rgb(0, 255, 0)",
        "5px solid rgb(0, 0, 255)",
    ];
    const indice = Math.floor(Math.random() * bordas.length);
    imagem.style.border = bordas[indice];
}