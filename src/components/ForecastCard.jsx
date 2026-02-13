import { Card } from "react-bootstrap";

const ForecastCard = ({ data }) => {
  const date = new Date(data.dt_txt).toLocaleDateString("it-IT", {
    weekday: "short",
    day: "numeric",
  });

  return (
    <Card
      className="h-100 border-0 shadow-sm py-3 text-white"
      style={{
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(5px)",
        borderRadius: "15px",
        border: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      <Card.Body className="p-1 text-center">
        <Card.Title
          className="h6 text-uppercase opacity-75"
          style={{ fontSize: "0.8rem" }}
        >
          {date}
        </Card.Title>
        <img
          src={`http://openweathermap.org/img/wn/${data.weather[0].icon}.png`}
          alt="weather icon"
          style={{ width: "50px" }}
        />
        <Card.Text className="h4 fw-bold mb-0">
          {Math.round(data.main.temp)}°C
        </Card.Text>
        <Card.Text className="small text-capitalize opacity-75">
          {data.weather[0].description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default ForecastCard;
