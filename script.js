const menufechado = document.getElementById("simbolo-menu-fechado");
const menuaberto = document.getElementById("simbolo-menu-aberto");
const menumobile = document.getElementById("menu-mobile");
const slogan = document.querySelector(".slogan");
const tituloprincipal = document.querySelector("h1");
const logo = document.getElementById("logo-vossaalma");
const topocabecalho = document.querySelector(".topo-cabeçalho");
const cabecalho = document.getElementById("cabeçalho");
const MenuMobileLinks = document.querySelectorAll(".menu-mobile-links");
const TrabalhosCasamentoLinks = document.querySelectorAll(".trabalhos");

//Abre o menu-mobile
menufechado.addEventListener("click", function clickmenu() {
  menufechado.style.display = "none";
  menuaberto.style.display = "flex";
  tituloprincipal.style.display = "none";
  logo.style.display = "none";
  slogan.style.display = "none";
  topocabecalho.style.justifyContent = "center";
  menumobile.style.display = "flex";
  cabecalho.style.justifyContent = "flex-start";
});

//Fecha o menu-mobile
menuaberto.addEventListener("click", function clickmenu() {
  menufechado.style.display = "flex";
  menuaberto.style.display = "none";
  tituloprincipal.style.display = "flex";
  logo.style.display = "flex";
  slogan.style.display = "flex";
  topocabecalho.style.justifyContent = "space-between";
  menumobile.style.display = "none";
  cabecalho.style.justifyContent = "space-between";
});

//Fecha o menu-mobile ao clicar em um dos links
MenuMobileLinks.forEach((link) => {
  link.addEventListener("click", function clickmenu() {
    menufechado.style.display = "flex";
    menuaberto.style.display = "none";
    tituloprincipal.style.display = "flex";
    logo.style.display = "flex";
    slogan.style.display = "flex";
    topocabecalho.style.justifyContent = "space-between";
    menumobile.style.display = "none";
    cabecalho.style.justifyContent = "space-between";
  });
});

//Muda a cor da borda dos itens do portifólio
TrabalhosCasamentoLinks.forEach((link) => {
  link.addEventListener("mouseover", function clickmenu() {
    const imagens = this.querySelector(".imagem");
    const NomesCasais = this.querySelector(".nomes-casais");

    imagens.style.borderColor = "#ffe600";
    NomesCasais.style.borderColor = "#ffe600";
  });
});

TrabalhosCasamentoLinks.forEach((link) => {
  link.addEventListener("mouseout", function clickmenu() {
    const imagens = this.querySelector(".imagem");
    const NomesCasais = this.querySelector(".nomes-casais");

    imagens.style.borderColor = "#EAD7C3";
    NomesCasais.style.borderColor = "#EAD7C3";
    NomesCasais.style.color = "black";
  });
});
