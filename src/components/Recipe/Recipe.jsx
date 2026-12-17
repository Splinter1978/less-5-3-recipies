import PropTypes from "prop-types";
import { FaClock, FaUsers, FaFire } from "react-icons/fa";
import { GiChefToque } from "react-icons/gi";
import RecipeInfo from "../RecipeInfo/RecipeInfo";
import "./Recipe.css";

const Recipe = ({
  name,
  time,
  servings,
  calories,
  difficulty,
  image,
}) => (
  <div className="recipe">
    <img className="recipe__image" src={image} alt={name} width="300" />
    <h2 className="recipe__title">{name}</h2>

    <ul className="recipe__info-list">
      <RecipeInfo text={`${time} min`} icon={<FaClock />} />
      <RecipeInfo text={`${servings} servings`} icon={<FaUsers />} />
      <RecipeInfo text={`${calories} kcal`} icon={<FaFire />} />
      <RecipeInfo
        text={"★".repeat(difficulty + 1)}
         icon={<GiChefToque />}
      />
    </ul>
  </div>
);

Recipe.propTypes = {
  name: PropTypes.string.isRequired,
  time: PropTypes.string.isRequired,
  servings: PropTypes.number.isRequired,
  calories: PropTypes.number.isRequired,
  difficulty: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
};

export default Recipe;