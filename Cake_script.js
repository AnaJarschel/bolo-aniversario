//Dar inicio
const overlay = document.getElementById("overlay");
const btnComecar = document.getElementById("btnComecar");

btnComecar.addEventListener("click", () => {
  overlay.style.display = "none";
});

//musica de fundo
const musica = document.getElementById("musica");

function fadeInMusica() {
  musica.volume = 0;
  musica.play();

  let volume = 0;
  const intervalo = setInterval(() => {
    if (volume < 0.5) {   // volume máximo (ajuste se quiser)
      volume += 0.00;
      musica.volume = volume;
    } else {
      clearInterval(intervalo);
    }
  }, 100);
}

//Troca de velas para mensagem
const velas = document.querySelectorAll(".vela");
const mensagem = document.getElementById("mensagem");

velas.forEach(vela => {
  vela.addEventListener("click", () => {
    vela.classList.add("apagada");

    const apagadas = document.querySelectorAll(".vela.apagada").length;

    if (apagadas === velas.length) {
      setTimeout(() => {
        window.location.href = "Cake2.html";
        }, 800);
    }
  });
});