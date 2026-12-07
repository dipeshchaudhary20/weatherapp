export default function About() {
  return (
    <main className="about-page">
      <section className="about-card">
        <div className="about-heading">
          <p className="weather-eyebrow">About Weatherly</p>
          <h1>Weather made simple</h1>
          <p>
            Weatherly helps you check the latest weather conditions in popular
            cities across Nepal in a clear, quick, and friendly way.
          </p>
        </div>

        <div className="about-grid">
          <article className="about-feature">
            <span className="about-feature__icon" aria-hidden="true">🌤️</span>
            <h2>Live Weather</h2>
            <p>View current temperature, humidity, wind speed, and coordinates.</p>
          </article>

          <article className="about-feature">
            <span className="about-feature__icon" aria-hidden="true">🌡️</span>
            <h2>Temperature Units</h2>
            <p>Switch easily between Celsius and Fahrenheit.</p>
          </article>

          <article className="about-feature">
            <span className="about-feature__icon" aria-hidden="true">🇳🇵</span>
            <h2>Nepal Time</h2>
            <p>Stay in sync with the live local date and time in Nepal.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
