let palavraAtual = "";
let tempoRestante = 10;
let timerId = null;

function mostrarTempo() {
    document.getElementById('tempo').innerText = `Tempo: ${tempoRestante}s`;
}

function iniciarTemporizador() {
    tempoRestante = 10;
    mostrarTempo();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
        tempoRestante--;
        mostrarTempo();
        if (tempoRestante <= 0) {
            clearInterval(timerId);
            fetch('/check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userInput: '.' })
            })
            .then(res => res.json())
            .then(data => {
                document.getElementById('resultado').innerText =
                    `Tempo esgotado! O correto seria: ${data.message.replace('Resposta incorreta. Traduções aceitas: ', '')}`;
                setTimeout(() => {
                    novoRound();
                }, 1500);
            });
        }
    }, 1000);
}

function novoRound() {
    fetch('/start')
        .then(res => res.json())
        .then(data => {
            palavraAtual = data.word;
            document.getElementById('pergunta').innerText = data.message;
            document.getElementById('resultado').innerText = "";
            document.getElementById('resposta').value = "";
            iniciarTemporizador();
        });
}

document.getElementById('resposta').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const resposta = document.getElementById('resposta').value;
        clearInterval(timerId); // para o temporizador ao enviar
        fetch('/check', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userInput: resposta })
        })
        .then(res => res.json())
        .then(data => {
            document.getElementById('resultado').innerText = data.message;
            atualizarPlacar();
            if (data.correct) {
                setTimeout(() => {
                    novoRound();
                }, 1000);
            } else {
                iniciarTemporizador(); // reinicia o tempo se errou
            }
        });
    }
});

function atualizarPlacar() {
    fetch('/score')
        .then(res => res.json())
        .then(data => {
            document.getElementById('placar').innerText =
                `Pontos: ${data.score} | Tentativas: ${data.attempts} | Acerto: ${data.accuracy}%`;
        });
}

window.onload = function() {
    novoRound();
    atualizarPlacar();
};