import "../styles/Stats.css";

function Stats() {
  return (
    <section className="stats">
      <div className="stats-box">
        <div className="stat">
          <h2>20+</h2>
          <p>Years Experience</p>
        </div>

        <div className="stat">
          <h2>95%</h2>
          <p>Patient Satisfaction</p>
        </div>

        <div className="stat">
          <h2>5000+</h2>
          <p>Patients Annually</p>
        </div>

        <div className="stat">
          <h2>10+</h2>
          <p>Healthcare Providers</p>
        </div>
      </div>
    </section>
  );
}

export default Stats;