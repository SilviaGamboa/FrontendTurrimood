import { useState } from "react";

function Contact({ documents, modal }) {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Versión demo (GitHub Pages): no hay backend, los datos no se envían ni se guardan
    setShowModal(true);

    // Limpiar formulario
    setName("");
    setEmail("");
  };

  return (
    <section className="section" id="contacto">
      <h2 className="title">Contacto</h2>

      <div className="contact-card">
        <p>
          ¡Únete a la aventura! Déjanos tu correo para que seas parte del
          proceso completo de este proyecto y conocer su avance.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Correo electrónico"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit">Enviar</button>

          <p className="terms-text">
            Al pulsar <strong>Enviar</strong>, aceptás nuestros{" "}
            <a
              href={documents.terms}
              target="_blank"
              rel="noopener noreferrer"
            >
              Términos y Condiciones
            </a>
          </p>
        </form>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="custom-modal">
            <h2>
              Tus datos han sido enviados
              <br />
              ¡Gracias!
            </h2>

            <div className="modal-images">
              <img src={modal.bearImage} alt="Oso" />
              <img src={modal.cheeseImage} alt="Queso" />
              <img src={modal.logoImage} alt="Logo" className="modal-logo" />
            </div>

            <button
              className="modal-button"
              onClick={() => setShowModal(false)}
            >
              Aceptar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Contact;