let senhaSecreta;
let tentativasUsadas;
const MAX_TENTATIVAS = 7;
let jogoEncerrado;

const inputSenha = document.getElementById("input-senha");
const btnTentar = document.getElementById("btn-tentar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnJogarNovamente = document.getElementById("btn-jogar-novamente");

const mensagemDica = document.getElementById("mensagem-dica");
const spanTentativas = document.getElementById("tentativas-restantes");
const alertaPoucas = document.getElementById("alerta-poucas-tentativas");

const caixaPrincipal = document.getElementById("caixa-principal");
const areaCofre = document.getElementById("area-cofre");
const imgCofre = document.getElementById("img-cofre");

const overview = document.getElementById("overview");
const tituloModal = document.getElementById("titulo-modal");
const textoTentativas = document.getElementById("texto-tentativas");
const imgCofreModal = document.getElementById("img-cofre-modal");

const IMG_FECHADO = "cofrefechado.png";

const IMG_ABERTO = "cofreaberto.png";

function iniciarJogo() {

  senhaSecreta = Math.floor(Math.random() * 50) + 1;
  tentativasUsadas = 0;
  jogoEncerrado = false;

  // Reseta textos e visuais
  spanTentativas.textContent = MAX_TENTATIVAS;
  mensagemDica.textContent = "Digite um número entre 1 e 50.";
  mensagemDica.style.color = "#3d405b";
  inputSenha.value = "";
  inputSenha.disabled = false;
  btnTentar.disabled = false;

  alertaPoucas.classList.add("escondido");
  overview.classList.add("escondido");
  caixaPrincipal.classList.remove("desbloqueado");
  areaCofre.classList.remove("animar-abertura");

  imgCofre.src = IMG_FECHADO;
  imgCofreModal.src = IMG_ABERTO;
}

function verificarSenha() {
  if (jogoEncerrado) return;

  const palpite = Number(inputSenha.value);

  if (!inputSenha.value || palpite < 1 || palpite > 50 || !Number.isInteger(palpite)) {
    mensagemDica.textContent = "Digite um número válido entre 1 e 50!";
    mensagemDica.style.color = "#d00000";
    inputSenha.value = "";
    inputSenha.focus();
    return;
  }

  tentativasUsadas++;
  const restantes = MAX_TENTATIVAS - tentativasUsadas;
  spanTentativas.textContent = restantes;

  if (palpite === senhaSecreta) {
    jogoEncerrado = true;
    mensagemDica.textContent = "Senha correta!";
    mensagemDica.style.color = "#2d6a4f";

    imgCofre.src = IMG_ABERTO;
    caixaPrincipal.classList.add("desbloqueado");
    areaCofre.classList.add("animar-abertura");

    imgCofreModal.classList.remove("escondido");
    tituloModal.textContent = "Cofre desbloqueado!";
    tituloModal.style.color = "#2d6a4f";

    const palavraTentativa = tentativasUsadas === 1 ? "tentativa" : "tentativas";
    textoTentativas.textContent = `Você descobriu a senha (${senhaSecreta}) em ${tentativasUsadas} ${palavraTentativa}!`;

    setTimeout(() => {
      overview.classList.remove("escondido");
    }, 500);

    return;
  }

  if (restantes === 0) {
    jogoEncerrado = true;
    mensagemDica.textContent = `Fim de jogo! A senha era ${senhaSecreta}.`;
    mensagemDica.style.color = "#d00000";
    inputSenha.disabled = true;
    btnTentar.disabled = true;

    imgCofreModal.classList.add("escondido");
    tituloModal.textContent = "Cofre Bloqueado! 🔒";
    tituloModal.style.color = "#d00000";
    textoTentativas.textContent = `Suas 7 tentativas acabaram. A senha secreta era ${senhaSecreta}.`;
    overview.classList.remove("escondido");
    return;
  }

  if (restantes === 2) {
    alertaPoucas.classList.remove("escondido");
  }

  if (senhaSecreta > palpite) {
    mensagemDica.textContent = "A senha é maior!";
    mensagemDica.style.color = "#e07a5f";
  } else {
    mensagemDica.textContent = "A senha é menor!";
    mensagemDica.style.color = "#e07a5f";
  }

  inputSenha.value = "";
  inputSenha.focus();
}

btnTentar.addEventListener("click", verificarSenha);
btnReiniciar.addEventListener("click", iniciarJogo);
btnJogarNovamente.addEventListener("click", iniciarJogo);

inputSenha.addEventListener("keypress", function (evento) {
  if (evento.key === "Enter") {
    verificarSenha();
  }
});

iniciarJogo();