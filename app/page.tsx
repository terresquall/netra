import SolarEye from '../components/SolarEye';

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>
            See your <span>cosmic blueprint</span>
          </h1>
          <p>
            Generate precise Vedic astrology (Jyotish) birth charts from your birth date, time, and place. Clear, accurate, and free to start.
          </p>
          <div className="hero-actions">
            <a href="/chart" className="btn">
              Generate Your Chart
            </a>
            <a href="/api/auth/signin" className="btn btn-secondary">
              Sign In to Save
            </a>
          </div>
          <div className="trust">
            Powered by Swiss Ephemeris precision • Google & Facebook login
          </div>
        </div>
        <div className="hero-visual">
          <div className="solar-eye-wrapper">
            <SolarEye />
          </div>
        </div>
      </div>
    </section>
  );
}
