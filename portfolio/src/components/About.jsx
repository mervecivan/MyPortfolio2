import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">
          {/* Profil Fotoğrafı */}
          <Col md={4} className="text-center mb-4 mb-md-0">
            <Image
              src="/img/merve.jpg" // burada kendi fotoğrafını ekleyebilirsin
              roundedCircle
              fluid
              alt="Profil Fotoğrafı"
            />
          </Col>

          {/* Hakkımda Yazısı */}
          <Col md={8}>
            <h2>Hakkımda</h2>
            <p className="lead">
              Merhaba! Ben Merve, teknolojiye tutkuyla bağlı bir yazılım geliştiricisiyim.
              React, Python ve veri analizi alanında çalışıyorum. Öğrenmeyi ve
              öğrendiklerimi projelerle pekiştirmeyi seviyorum.
            </p>
            <p>
              Kod yazmanın yanı sıra içerik üretmeyi, araştırma yapmayı ve sürekli yeni
              şeyler öğrenmeyi hayatımın bir parçası haline getirdim. Bu portfolyo sitesi,
              yaptıklarımı sergilemek ve yeni fırsatlar için kendimi tanıtmak amacıyla
              hazırlandı.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
