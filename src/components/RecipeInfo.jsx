function RecipeInfo({ recipe }) {

  return (
    <section className="section" id="receta">

      <h2 className="title">
        Sobre esta receta
      </h2>

      <div className="glass-card">

        <img
          src={recipe.recipeImage}
          alt="Imagen receta"
          className="recipe-small-image"
        />

        <p>
          {recipe.description}
        </p>

      </div>

    </section>
  );
}

export default RecipeInfo;