function Navbar({ logo }) {

  return (
    <header className="navbar">

    <a
  href="#inicio"
  className="logo-link"
>

  <img
    src={logo}
    alt="Logo TurriMood"
    className="logo-image"
  />

</a>
      <nav>

        <a href="#inicio">
          Inicio
        </a>

        <a href="#receta">
          Receta
        </a>

        <a href="#sobre">
          Sobre nosotros
        </a>

        <a href="#contacto">
          Suscribirse
        </a>

      </nav>

    </header>
  );
}

export default Navbar;