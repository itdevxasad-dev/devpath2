// src/components/Header/Header.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/icons/ChatGPT Image 3 нояб. 2025 г., 15_17_21.png";
import Menu from "../Menu/Menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pages = [
    { text: "Bosh sahifa", path: "/home" },
    { text: "Biz haqimizda", path: "/about" },
    { text: "Aloqa", path: "/contact" },
    { text: "Kurslar", path: "/courses" },
    { text: "Profil", path: "/profile", isButton: true },
  ];

  return (
    <header className="site-header">
      <div className="header-inner container">
        {/* Logo */}
        <Link to="/home" className="logo-wrapper">
          <img src={Logo} alt="DevPath Logo" className="logo-img" />
          <div>
            <p className="logo-title">DevPath</p>
            <p className="logo-subtitle">Online IT Kurslar</p>
          </div>
        </Link>

        {/* Hamburger Button (mobile) */}
        <button
          className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu ochish/yopish"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation */}
        <nav className={`nav-menu ${isMenuOpen ? "open" : ""}`}>
          <ul>
            {pages.map((page) => (
              <Menu
                key={page.text}
                text={page.text}
                path={page.path}
                isButton={page.isButton}
                onClick={() => setIsMenuOpen(false)} // mobil menyuni yopish
              />
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;