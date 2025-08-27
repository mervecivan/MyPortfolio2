import React from "react";
import MyNavbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{height: '100%' }}>
      <MyNavbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
      {/* About, Projects, Contact kısımları buraya eklenecek */}
    </div>
  );
}

export default App;
