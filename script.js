function irParaTela(idDaProximaTela) {
    // Remove a classe 'ativa' de todas as telas
    document.querySelectorAll('.tela').forEach(tela => {
        tela.classList.remove('ativa');
    });

    // Adiciona a classe 'ativa' na tela desejada
    const proxima = document.getElementById(idDaProximaTela);
    proxima.classList.add('ativa');

    // Se for a tela 3, solta uns confetes de leve
    if (idDaProximaTela === 'tela3') {
        lancarConfetes();
    }
}

function lancarConfetes() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}