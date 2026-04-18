
const projetos = [
  {
    titulo: "Jogo do Adivinha (Guessing Game)",
    descricao: "Jogo de adivinhação desenvolvido com JavaScript puro.",
    categoria: "js",
    imagem: "assets/game_adivinha.png",
    github: "https://github.com/limajessicaa/game_adivinha",
    demo: "https://limajessicaa.github.io/game_adivinha/"
  },
  {
    titulo: "Decodificador",
    descricao: "Codificador e Decodificador moderno e responsivo com HTML e CSS.",
    categoria: "html",
    imagem: "assets/decodificador.png",
    github: "https://github.com/limajessicaa/decodificador",
    demo: "https://limajessicaa.github.io/Decodificador-/"
  },
  {
    titulo: "Meu Portfólio",
    descricao: "Portfólio pessoal desenvolvido com HTML, CSS e JavaScript.",
    categoria: "react",
    imagem: "assets/primeiro-portfolio.png",
    github: "https://github.com/limajessicaa/todo-list",
    demo: "https://limajessicaa.github.io/portfolio/"
  }
];


let filtroAtual = "todos";
const categorias = {
  js: "JavaScript",
  html: "HTML/CSS",
  react: "React"
};


function renderizarProjetos(filtro = "todos") {

  const container = document.getElementById("lista-projetos");
  if (!container) return;

  container.innerHTML = "";

  const filtrados = filtro === "todos"
    ? projetos
    : projetos.filter(p => p.categoria.toLowerCase() === filtro.toLowerCase());

  filtrados.forEach(projeto => {

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="card-thumb">
        <img src="${projeto.imagem}" alt="${projeto.titulo}">
      </div>

      <div class="card-body">
        <span class="card-tag">
          ${categorias[projeto.categoria] || "Projeto"}
        </span>

        <h3>${projeto.titulo}</h3>

        <p class="card-desc">
          ${projeto.descricao}
        </p>

        <div class="card-links">
          <a href="${projeto.demo}" target="_blank" class="card-link primary">
            🚀 Ver Projeto
          </a>

          <a href="${projeto.github}" target="_blank" class="card-link secondary">
            GitHub
          </a>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}


function filtrar(categoria, botao) {

  filtroAtual = categoria;

  document.querySelectorAll(".tab").forEach(btn => {
    btn.classList.remove("active");
  });

  botao.classList.add("active");

  renderizarProjetos(categoria);
}

function enviarForm(event) {
  event.preventDefault();
  alert("Mensagem enviada com sucesso! 🚀");
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarProjetos();
});