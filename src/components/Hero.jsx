import { motion } from "framer-motion";

function Hero({ recipe }) {

  return (
    <section className="hero" id="inicio">

      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >

        <h1>
          Turrimood
        </h1>

        <h2>
          {recipe.title}
        </h2>

        <p>
          {recipe.slogan}
        </p>

        <a href="#receta" className="pink-button">

          Ver receta

        </a>

      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >

        <img
          src={recipe.heroImage}
          alt="Mermelada de fresa"
          className="hero-image"
        />

      </motion.div>

      <div className="scroll-indicator">
  <span></span>
</div>

    </section>
  );
}

export default Hero;