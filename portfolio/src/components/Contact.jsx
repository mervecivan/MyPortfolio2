import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">İletişim</h2>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Form>
              {/* İsim */}
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Adınız</Form.Label>
                <Form.Control type="text" placeholder="Adınızı giriniz" />
              </Form.Group>

              {/* Email */}
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>E-posta</Form.Label>
                <Form.Control type="email" placeholder="E-posta adresinizi giriniz" />
              </Form.Group>

              {/* Mesaj */}
              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Mesajınız</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Mesajınızı yazınız" />
              </Form.Group>

              {/* Gönder Butonu */}
              <div className="text-center">
                <Button className="btn-purple" type="submit">
                  Gönder
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
