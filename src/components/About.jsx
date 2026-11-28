function About({ cards }) {
  return (
    <section className="section" id="sobre">
      <h2 className="title">Sobre Nosotros</h2>

      <div className="about-grid">
        {cards.map((card, index) => (
          <article className="about-card" key={index}>

            {/* Imagen clickeable SOLO para elguche.com */}
            {card.title === "elguche.com" ? (
              <a
                href="http://elguche.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={card.image}
                  alt={`Logo ${card.title}`}
                  className="about-logo"
                />
              </a>
            ) : (
              <img
                src={card.image}
                alt={`Logo ${card.title}`}
                className="about-logo"
              />
            )}

            <h3>{card.title}</h3>

            <p>{card.description}</p>

            <div className="socials">
              {card.socials.map((social, index) => (
                <a
                  href={social.url}
                  key={index}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={social.icon}
                    alt="Red social"
                  />
                </a>
              ))}
            </div>

          </article>
        ))}
      </div>
    </section>
  );
}

export default About;