import PropTypes from "prop-types";
import "./RecipeInfo.css";

const RecipeInfo = ({ text, icon }) => (
  <li className="recipe-info">
    {icon}
    <span className="recipe-info__text">{text}</span>
  </li>
);

RecipeInfo.propTypes = {
  text: PropTypes.string.isRequired,
  icon: PropTypes.element.isRequired, // React-елемент з react-icons
};

export default RecipeInfo;