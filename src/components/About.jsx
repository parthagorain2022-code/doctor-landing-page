import "../styles/About.css";

function About() {
  return (
    <section className="about">
      <div className="about-grid">
        <div>
          <div className="section-title">
            About Us
          </div>

          <h2>
            ProHealth Is A Team Of Experienced Medical
            Professionals
          </h2>

          <p>
            Dedicated to providing top-quality healthcare
            services. We believe in a holistic approach
            that focuses on treating the whole person,
            not just the illness or symptoms.
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=900"
            alt="doctor"
          />
        </div>
      </div>
    </section>
  );
}

export default About;