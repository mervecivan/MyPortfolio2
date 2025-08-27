import React from "react";
import "../css/App.css";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Projects() {
  const projects = [
    {
      title: "React Portfolio",
      description: "React ve Bootstrap kullanarak oluşturduğum kişisel portfolyo sitesi.",
      img: "https://via.placeholder.com/300x200",
      link: "#"
    },
    {
      title: "Veri Analizi Projesi",
      description: "Python ve Power BI kullanarak veri görselleştirme ve analiz çalışmaları.",
      img: "https://via.placeholder.com/300x200",
      link: "#"
    },
    {
      title: "Mobil Uygulama",
      description: "React Native ile geliştirilmiş basit bir mobil uygulama örneği.",
      img: "https://via.placeholder.com/300x200",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Projelerim</h2>
        <Row>
          {projects.map((project, index) => (
            <Col md={6} lg={4} className="mb-4" key={index}>
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src={project.img} alt={project.title} />
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  {/* Düzgün ve güvenli link için as="a" kullanıyoruz */}
                  <Button
                    className="btn-purple"
                    as="a"
                    href={project.link}
                    target="_blank"
                  >
                    İncele
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
