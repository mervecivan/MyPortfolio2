import React from "react";
import "../css/App.css";
import { Container, Button } from "react-bootstrap";

function Hero() {
  return (
    <section className="bg-dark text-white d-flex align-items-center" style={{ minHeight: "100vh", minWidth: "100%" }}>
      <Container className="text-center">
        <h1 className="display-3">
          Merhaba, Ben Merve <span role="img" aria-label="wave">👋</span>
        </h1>
        <p className="lead">
          React & Data Enthusiast | Developer | Open to Learning
        </p>
        <Button className="btn-purple" href="#projects">
          Projelerim
        </Button>
      </Container>
    </section>
  );
}

export default Hero;
