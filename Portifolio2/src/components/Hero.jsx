function Hero() {
  return (
    <section id="home" className="hero">

      <div className="img-sobre">
        <img src="/assets/FotoPerfil.png" alt="Jessica Lima" />
      </div>

      <div className="hero-content">
        <p className="hero-tag">Desenvolvedora Web</p>
        <h1>Jessica <br /> Lima</h1>

        <p className="hero-descricao">
          Estudante apaixonada por tecnologia...
        </p>

        <div className="hero-btns">
          <a href="#projetos" className="btn-primary">Ver Projetos →</a>
          <a href="#contato" className="btn-secondary">▶ Contato</a>
        </div>
      </div>
    </section>
  )
}

export default Hero