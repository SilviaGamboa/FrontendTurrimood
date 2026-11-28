function Footer({ documents }) {

  if (!documents) {

    return null;
  }

  return (

    <footer className="footer">

      <div className="footer-links">

        <div className="footer-column">

          <a
            href={documents.terms}
            target="_blank"
            rel="noopener noreferrer"
          >
            Términos y condiciones
          </a>

        </div>

        <a
          href="#inicio"
          className="footer-button"
        >
          Volver al inicio↑
        </a>

        <div className="footer-column">

          <a href="#ingredientes">
            Receta
          </a>

          <a href="#sobre">
            Sobre nosotros
          </a>

          <a href="#receta">
            Reseña
          </a>

        </div>

      </div>

      <p className="footer-copy">
        Copyright © 2026 Turrimood
      </p>

    </footer>
  );
}

export default Footer;