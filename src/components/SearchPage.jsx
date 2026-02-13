import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Row, Col, Card } from "react-bootstrap";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/details/${query}`);
  };

  return (
    <div className="weather-background d-flex align-items-center justify-content-center">
      <Container>
        <Row className="w-100 justify-content-center m-0">
          <Col md={8} lg={5}>
            <Card
              className="shadow-lg border-0 p-4"
              style={{
                borderRadius: "30px",
                background: "rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(15px) saturate(140%)",

                border: "1px solid rgba(255, 255, 255, 0.3)",
              }}
            >
              <Card.Body>
                <div className="text-center mb-4">
                  <span
                    style={{
                      fontSize: "60px",
                      filter: "drop-shadow(0 0 10px rgba(255,255,255,0.4))",
                    }}
                  >
                    🌍
                  </span>

                  <h1
                    className="fw-bold text-white mt-3"
                    style={{
                      textShadow: "2px 4px 10px rgba(0,0,0,0.3)",
                      fontSize: "2.5rem",
                    }}
                  >
                    Meteo World
                  </h1>
                  <p className="text-white opacity-75 fw-light">
                    Previsioni in tutte le città del mondo
                  </p>
                </div>

                <Form onSubmit={handleSearch}>
                  <Form.Group className="mb-4">
                    <Form.Control
                      size="lg"
                      type="text"
                      placeholder="Cerca una città..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="rounded-pill border-0 shadow-sm"
                      style={{
                        background: "rgba(255, 255, 255, 0.9)",
                        paddingLeft: "20px",
                      }}
                    />
                  </Form.Group>
                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100 rounded-pill py-3 fw-bold shadow-lg"
                    style={{
                      fontSize: "1.1rem",
                      background: "linear-gradient(45deg, #007bff, #00d2ff)",
                      border: "none",
                      letterSpacing: "1px",
                    }}
                  >
                    CERCA ORA
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SearchPage;
