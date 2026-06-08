import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import { getWeatherByCity } from "./services/weatherService";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [risk, setRisk] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [error, setError] = useState("");

  const analyzeAgricultureRisk = (data) => {
    const temp = data.main.temp;
    const humidity = data.main.humidity;

    if (temp > 32) {
      setRisk("ALTO");
      setRecommendation(
        "Temperatura elevada. Recomenda-se reforçar a irrigação."
      );
    } else if (humidity > 80) {
      setRisk("MÉDIO");
      setRecommendation(
        "Alta umidade detectada. Evite irrigação excessiva."
      );
    } else {
      setRisk("BAIXO");
      setRecommendation(
        "Condições favoráveis para atividades agrícolas."
      );
    }
  };

  const searchCity = async () => {
    try {
      setError("");

      const data = await getWeatherByCity(city);

      setWeather(data);

      analyzeAgricultureRisk(data);
    } catch (err) {
      setError("Cidade não encontrada.");
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <h1>OrbitFarm</h1>

      <p>
        Plataforma de apoio à tomada de decisão agrícola baseada em dados climáticos e monitoramento espacial.


      </p>
      <div className="section">
        <h3>Problema Identificado</h3>

        <p>
          Produtores rurais frequentemente enfrentam perdas causadas por mudanças
          climáticas inesperadas, excesso de chuvas ou períodos de seca.
          O OrbitFarm auxilia na análise dessas condições utilizando dados
          climáticos para apoiar decisões agrícolas mais eficientes.
        </p>
      </div>

      <div className="search-area">
        <input
          type="text"
          placeholder="Digite uma cidade"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={searchCity}>
          Analisar
        </button>
      </div>

      {error && <p>{error}</p>}

      {weather && (
        <WeatherCard
          weather={weather}
          risk={risk}
          recommendation={recommendation}
        />
      )}

      <div className="section">
        <h3>Tecnologias Utilizadas</h3>

        <p>React</p>
        <p>Vite</p>
        <p>Axios</p>
        <p>OpenWeather API</p>
      </div>

      <footer className="footer">
        <p>OrbitFarm © 2026</p>
        <p>Global Solution FIAP</p>
      </footer>

    </div>
  );
}

export default App;