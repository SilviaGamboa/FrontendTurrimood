function Ingredients({ recipe }) {

  return (

    <section className="section" id="ingredientes">

      <h2 className="title">
        Ingredientes
      </h2>

      <div className="ingredients-list">

        {recipe.ingredients.map((ingredient, index) => (

          <article
            key={index}
            className={`
              ingredient-item
              ${ingredient.color}
              ${ingredient.isNote ? "full-width-card" : ""}
            `}
          >

            <img
              src={ingredient.image}
              alt={`Ingrediente ${ingredient.name}`}
            />

            <div>

              <h3>
                {ingredient.name}
              </h3>

              <span>
                {ingredient.amount}
              </span>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Ingredients;