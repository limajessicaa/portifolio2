function Header() {
  return (
    <header className="header">
      <div className="logo">Portfólio<span>.</span></div>

      <nav className="nav">
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#contato" className="nav-cta">Contato</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header