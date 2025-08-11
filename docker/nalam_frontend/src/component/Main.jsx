import React from "react";
import Home from "./Home";
import About from "./About";
import Menu from "./Menu";
import "../App.css";
import Contact from "./Contact";
const Main = () => {
  return (
    <div className="main">
      <Home />
      <About />
      <Menu />
      <Contact />
    </div>
  );
};

export default Main;
