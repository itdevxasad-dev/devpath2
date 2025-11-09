import React from "react";
import { Link } from "react-router-dom";

const Menu = ({ text, path, isButton }) => {
  return (
    <li className="menu-item">
      {isButton ? (
        <Link to={path} className="menu-btn">
          {text}
        </Link>
      ) : (
        <Link to={path} className="menu-link">
          {text}
        </Link>
      )}
    </li>
  );
};

export default Menu;