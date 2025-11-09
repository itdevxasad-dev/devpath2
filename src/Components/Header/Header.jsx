// src/components/Header/Header.jsx
import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/icons/ChatGPT Image 3 нояб. 2025 г., 15_17_21.png";
import Menu from "../Menu/Menu";

const Header = () => {
  const pages = [
    { text: "Bosh sahifa", path: "/home" },
    { text: "Biz haqimizda", path: "/about" },
    { text: "Aloqa", path: "/contact" },
    { text: "Kurslar", path: "/courses" },
    { text: "Profil", path: "/profile", isButton: true },
  ];

  return (
    <header>
      <div className="header-inner container">
        <Link to="/home" className="logo-wrapper">
          <img src={Logo} alt="DevPath Logo" className="logo-img" />
          <div>
            <p className="logo-title">DevPath</p>
            <p className="logo-subtitle">Online IT Kurslar</p>
          </div>
        </Link>

        <nav>
          <ul>
            {pages.map((page) => (
              <Menu key={page.text} {...page} />
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;