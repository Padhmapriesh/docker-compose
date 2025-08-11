import React, { useState } from "react";
import "../css/nav.css";
import { HashLink as Link } from "react-router-hash-link";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div
      className="navbar"
      style={{
        width: isOpen ? "85vw" : "",
        height: isOpen ? "15rem" : "",
      }}
    >
      <div
        className="navcontent"
        style={{
          display: isOpen ? "flex" : "",
          flexDirection: isOpen ? "column" : "",
        }}
      >
        <Link className="Link" to="#home" onClick={closeMenu}>
          HOME
        </Link>
        <Link className="Link" to="#about" smooth onClick={closeMenu}>
          ABOUT
        </Link>
        <Link className="Logo" to="#home" onClick={closeMenu}>
          LOGO
        </Link>
        <Link className="Link" to="#menu" smooth onClick={closeMenu}>
          MENU
        </Link>
        <Link className="Link" to="#contact" smooth onClick={closeMenu}>
          CONTACT
        </Link>
      </div>

      <button
        className="hamburger"
        onClick={toggleMenu}
        style={{
          position: isOpen ? "absolute" : "",
          top: isOpen ? "20px" : "",
          right: isOpen ? "20px" : "",
        }}
      >
        ☰
      </button>
    </div>
  );
};

export default Nav;
