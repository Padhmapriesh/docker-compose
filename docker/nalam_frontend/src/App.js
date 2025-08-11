import "./App.css";
import Nav from "./component/Nav";
// import Home from "./component/Home";
// import About from "./component/About";
// import Menu from "./component/Menu";
// import Contact from "./component/Contact";
// import { Route, Routes } from "react-router-dom";
import Main from "./component/Main";
function App() {
  return (
    <div className="App">
      <Nav />
      <Main />
      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes> */}
    </div>
  );
}

export default App;
