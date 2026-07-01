// EFEITO 1: Rolagem Suave para os links do Menu
const linksMenu = document.querySelectorAll('nav ul li a[href^="#"]');

linksMenu.forEach(link => {
    link.addEventListener('click', function(evento) {
        evento.preventDefault(); // Impede o pulo brusco padrão

        // Pega o ID da seção (ex: #experiencia)
        const idAlvo = this.getAttribute('href'); 
        const secaoAlvo = document.querySelector(idAlvo);

        if (secaoAlvo) {
            // Faz o navegador deslizar suavemente até a seção
            secaoAlvo.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const palavras = ["Coordenador.", "Engenharia de Softaware.", "Inglês.", "Liderança.", "HTML e CSS", "Pacote Office"];
let indexPalavra = 0;
let indexLetra = 0;
let apagando = false;
const elementoTexto = document.getElementById("texto-dinamico");

function digitar() {
    const palavraAtual = palavras[indexPalavra];
    
    if (!apagando) {
        // Digitando letra por letra
        elementoTexto.textContent = palavraAtual.substring(0, indexLetra + 1);
        indexLetra++;
        
        if (indexLetra === palavraAtual.length) {
            // Espera 2 segundos antes de começar a apagar
            apagando = true;
            setTimeout(digitar, 2000);
            return;
        }
    } else {
        // Apagando letra por letra
        elementoTexto.textContent = palavraAtual.substring(0, indexLetra - 1);
        indexLetra--;
        
        if (indexLetra === 0) {
            apagando = false;
            indexPalavra = (indexPalavra + 1) % palavras.length; // Passa para a próxima palavra
        }
    }
    
    // Define velocidades diferentes para digitar e apagar
    const velocidade = apagando ? 50 : 100;
    setTimeout(digitar, velocidade);
}

// Inicia o efeito assim que a página carregar
document.addEventListener("DOMContentLoaded", digitar);

@keyframes float {
    0% {
        transform: translateY(0px);
    }
    50% {
        transform: translateY(-8px);
    }
    100% {
        transform: translateY(0px);
    }
}

