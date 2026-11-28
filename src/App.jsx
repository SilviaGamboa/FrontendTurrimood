import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RecipeInfo from "./components/RecipeInfo";
import Ingredients from "./components/Ingredients";
import Preparation from "./components/Preparation";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import content from "./data/content.json";
import "./styles/app.css";

// Convierte "/images/x.png" en "/FrontendTurrimood/images/x.png" (o "/images/x.png" en local)
const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const data = {
  ...content,
  recipe: {
    ...content.recipe,
    heroImage: asset(content.recipe.heroImage),
    recipeImage: asset(content.recipe.recipeImage),
    ingredients: content.recipe.ingredients.map((ingredient) => ({
      ...ingredient,
      image: asset(ingredient.image),
    })),
    steps: content.recipe.steps.map((step) => ({
      ...step,
      image: asset(step.image),
    })),
  },
  aboutCards: content.aboutCards.map((card) => ({
    ...card,
    image: asset(card.image),
    socials: card.socials.map((social) => ({
      ...social,
      icon: asset(social.icon),
    })),
  })),
  siteData: {
    ...content.siteData,
    logo: asset(content.siteData.logo),
    backgroundImage: asset(content.siteData.backgroundImage),
  },
  documents: {
    ...content.documents,
    terms: asset(content.documents.terms),
  },
  modal: {
    ...content.modal,
    bearImage: asset(content.modal.bearImage),
    cheeseImage: asset(content.modal.cheeseImage),
    logoImage: asset(content.modal.logoImage),
  },
};

function App() {
  return (
    <div
      className="background"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.72), rgba(255,255,255,0.72)),
          url(${data.siteData.backgroundImage})
        `,
      }}
    >
      <Hero recipe={data.recipe} />
      <Navbar logo={data.siteData.logo} />

      <div className="app-container">
        <RecipeInfo recipe={data.recipe} />
        <Ingredients recipe={data.recipe} />
        <Preparation recipe={data.recipe} />
        <About cards={data.aboutCards} />
        <Contact documents={data.documents} modal={data.modal} />
      </div>

      <Footer documents={data.documents} />
    </div>
  );
}

export default App;