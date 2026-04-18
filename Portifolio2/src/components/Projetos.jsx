import { useState } from "react"
import projetos from "../data/projetos"

function Projetos() {
  const [filtro, setFiltro] = useState("todos")

  const categorias = {
    js: "JavaScript",
    html: "HTML/CSS",
    react: "React"
  }

  const filtrados =
    filtro === "todos"
      ? projetos
      : projetos.filter(p => p.categoria === filtro)

  return (
    <section id="projetos" className="projetos">
      <p className="logo-projeto">Portfólio</p>
      <h2 className="logo-projeto">Projetos</h2>

      {/* BOTÕES */}
      <div className="filter-buttons">
        <button onClick={() => setFiltro("todos")} className={`tab ${filtro === "todos" ? "active" : ""}`}>
          📂 Todos
        </button>
        <button onClick={() => setFiltro("html")} className={`tab ${filtro === "html" ? "active" : ""}`}>
          HTML/CSS
        </button>
        <button onClick={() => setFiltro("js")} className={`tab ${filtro === "js" ? "active" : ""}`}>
          JavaScript
        </button>
        <button onClick={() => setFiltro("react")} className={`tab ${filtro === "react" ? "active" : ""}`}>
          React
        </button>
      </div>

      {/* CARDS */}
      <div id="lista-projetos">
        {filtrados.map((p, index) => (
          <div key={index} className="card">
            <div className="card-thumb">
              <img src={p.imagem} alt={p.titulo} />
            </div>

            <div className="card-body">
              <span className="card-tag">
                {categorias[p.categoria]}
              </span>

              <h3>{p.titulo}</h3>

              <p>{p.descricao}</p>

              <div className="card-links">
                <a href={p.demo} target="_blank" className="card-link primary">
                  🚀 Ver Projeto
                </a>

                <a href={p.github} target="_blank" className="card-link secondary">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projetos