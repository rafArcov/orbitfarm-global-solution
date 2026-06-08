function WeatherCard({ weather, risk, recommendation }) {

  const riskClass =
    risk === "ALTO"
      ? "risk-high"
      : risk === "MÉDIO"
      ? "risk-medium"
      : "risk-low";

  return (
    <div className="weather-card">

      <h2>{weather.name}</h2>

      <div className="info-grid">

        <div className="info-box">
          🌡️
          <h3>Temperatura</h3>
          <p>{weather.main.temp}°C</p>
        </div>

        <div className="info-box">
          💧
          <h3>Umidade</h3>
          <p>{weather.main.humidity}%</p>
        </div>

        <div className="info-box">
          🌬️
          <h3>Vento</h3>
          <p>{weather.wind.speed} m/s</p>
        </div>

        <div className="info-box">
          ☁️
          <h3>Clima</h3>
          <p>{weather.weather[0].description}</p>
        </div>

      </div>

      <div className="section">
        <h3>Risco Agrícola</h3>

        <p className={riskClass}>
          {risk === "ALTO" && "🔴 ALTO"}
          {risk === "MÉDIO" && "🟡 MÉDIO"}
          {risk === "BAIXO" && "🟢 BAIXO"}
        </p>

        <p>{recommendation}</p>
      </div>

      <div className="section">
        <h3>🛰️ Dados Orbitais</h3>

        <p>Satélite: OrbitFarm-1</p>
        <p>Cobertura: Global</p>
        <p>Monitoramento: Climático e Agrícola</p>
      </div>

      <div className="section">
        <h3>🌱 Impacto Esperado</h3>

        <p>✓ Redução do desperdício de água</p>
        <p>✓ Planejamento agrícola mais eficiente</p>
        <p>✓ Apoio à tomada de decisão</p>
        <p>✓ Monitoramento remoto de lavouras</p>
      </div>

    </div>
  );
}

export default WeatherCard;