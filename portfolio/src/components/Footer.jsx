import React from "react";
import { Container } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";


function Footer() {
  return (
    <footer className="bg-dark text-white py-4">
      <Container className="text-center">
        <h5>Merve Civan</h5>
        <div className="d-flex justify-content-center gap-3 my-3">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-white fs-4">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="text-white fs-4">
            <FaLinkedin />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="text-white fs-4">
            <FaTwitter />
          </a>
        </div>
        <p className="mb-0">&copy; {new Date().getFullYear()} Tüm Hakları Saklıdır.</p>
      </Container>
    </footer>
  );
}

export default Footer;
