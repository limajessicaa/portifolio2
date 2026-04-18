function Contato() {

  function enviarForm(e) {
    e.preventDefault()
    alert("Mensagem enviada com sucesso 🚀")
  }

  return (
    <section id="contato" className="contato">

      <div>
        <p className="contato-logo">Contato</p>
        <h2>Vamos trabalhar juntas</h2>
      </div>

      <form onSubmit={enviarForm} className="contact-form">
        <input placeholder="Nome" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Mensagem"></textarea>
        <button>Enviar</button>
      </form>

    </section>
  )
}

export default Contato