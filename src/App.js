import recipes from "./data/recipies.json";
import Recipe from "./components/Recipe/Recipe";
import "./App.css";

const App = () => (
  <div className="App">
    <h1>Recipes</h1>
    <div className="recipes">
      {recipes.map(({ name, time, servings, calories, difficulty, image }) => (
        <Recipe
          key={name}
          name={name}
          time={time}
          servings={servings}
          calories={calories}
          difficulty={difficulty}
          image={image}
        />
      ))}
    </div>
  </div>
);

export default App;
