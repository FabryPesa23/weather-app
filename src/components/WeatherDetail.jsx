import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container,Row,Col,Card,Button,Spinner,Alert,} from "react-bootstrap";
import ForecastCard from "./ForecastCard";

const WeatherDetail = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const API_KEY = "fb90a6e6e670ee532a086de7c98b0d36";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(false);
      try {
        const resCurr = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=it`,
        );
        const resFore = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=it`,
        );

        if (resCurr.ok && resFore.ok) {
          const dataCurr = await resCurr.json();
          const dataFore = await resFore.json();

          setWeather(dataCurr);
          const dailyData = dataFore.list.filter((reading) =>
            reading.dt_txt.includes("12:00:00"),
          );
          setForecast(dailyData);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Errore nel recupero dati:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [cityName]);

  if (loading) {
    return (
      <div className="weather-background d-flex align-items-center justify-content-center">
        <div className="text-center">
          <Spinner animation="border" variant="light" />
          <p className="mt-3 text-white fw-bold">In volo verso {cityName}...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-background">
        <Container className="pt-5 text-center">
          <Alert
            variant="danger"
            className="glass-panel border-0 d-inline-block p-4 shadow text-white"
          >
            <h4 className="fw-bold">"{cityName}" non trovata!</h4>
            <p>Non siamo riusciti a trovare questa località.</p>
            <Button
              variant="light"
              className="mt-2 rounded-pill fw-bold"
              onClick={() => navigate("/")}
            >
              CERCA DI NUOVO
            </Button>
          </Alert>
        </Container>
      </div>
    );
  }

  return (
    <div className="weather-background">
      <Container className="py-5">
        <Button
          variant="outline-light"
          onClick={() => navigate("/")}
          className="mb-4 rounded-pill px-4 fw-bold shadow-sm"
          style={{ backdropFilter: "blur(5px)", border: "2px solid white" }}
        >
          ← Cambia Località
        </Button>

        {weather && (
          <Card className="glass-panel text-white p-4 border-0 shadow-lg">
            <Card.Body className="text-center p-0">
              <div className="mb-4">
                <h1
                  className="display-1 fw-bold mb-0"
                  style={{ textShadow: "2px 4px 15px rgba(0,0,0,0.4)" }}
                >
                  {weather.name}
                </h1>
                <p className="h4 text-uppercase tracking-widest opacity-75">
                  {weather.sys.country}
                </p>
              </div>

              <Row className="align-items-center justify-content-center my-5">
                <Col xs={12} md={5}>
                  <img
                    src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                    alt="meteo"
                    style={{
                      filter: "drop-shadow(0 0 20px rgba(255,255,255,0.6))",
                      width: "200px",
                    }}
                  />
                </Col>
                <Col xs={12} md={5}>
                  <div
                    className="display-1 fw-bold"
                    style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.2)" }}
                  >
                    {Math.round(weather.main.temp)}°C
                  </div>
                  <div className="h3 text-capitalize fw-light fst-italic">
                    {weather.weather[0].description}
                  </div>
                </Col>
              </Row>

              <hr
                className="my-5"
                style={{ opacity: 0.3, borderTop: "2px solid white" }}
              />

              <h3 className="mb-4 fw-light text-uppercase tracking-wide pb-3">
                Previsioni per i prossimi 5 giorni
              </h3>
              <Row className="g-3 justify-content-center">
                {forecast.map((day) => (
                  <Col key={day.dt} xs={6} md={4} lg={true}>
                    <ForecastCard data={day} />
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        )}
      </Container>
    </div>
  );
};

export default WeatherDetail;
