import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Preparation({ recipe }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const sections = document.querySelectorAll(".step-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Solo actualizamos si el elemento está intersectando activamente
          if (entry.isIntersecting) {
            setActiveStep(Number(entry.target.dataset.index));
          }
        });
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleStepClick = (index) => {
    const target = document.getElementById(`step-${index}`);

    if (target) {
      const isMobile = window.innerWidth <= 768;
      const offset = isMobile ? 290 : 220;

      const topPosition =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        offset;

      // 💡 CORRECCIÓN: Establecemos el paso activo inmediatamente al hacer clic
      setActiveStep(index);

      window.scrollTo({
        top: topPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="section">
      <h2 className="title">Preparación</h2>

      <div className="horizontal-stepper">
        {recipe.steps.map((step, index) => (
          <div key={index} className="step-wrapper">
            <button
              className={`step-circle ${
                activeStep === index ? "active-circle" : ""
              }`}
              onClick={() => handleStepClick(index)}
            >
              {index + 1}
            </button>

            {index !== recipe.steps.length - 1 && (
              <div className="horizontal-line"></div>
            )}
          </div>
        ))}
      </div>

      <div className="steps-content">
        {recipe.steps.map((step, index) => (
          <motion.article
            key={index}
            id={`step-${index}`}
            className="step-section"
            data-index={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false }}
          >
            <div className="step-card">
              <div className="step-grid">
                <div>
                  <span className="step-label">Paso {index + 1}</span>
                  <h2>{step.text}</h2>
                </div>

                <motion.img
                  src={step.image}
                  alt={`Paso ${index + 1}`}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Preparation;