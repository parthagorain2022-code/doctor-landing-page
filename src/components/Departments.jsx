import "../styles/Departments.css";

function Departments() {
  const departments = [
    {
      icon: "🚑",
      title: "Emergency",
      desc: "24/7 emergency care services.",
    },
    {
      icon: "👶",
      title: "Pediatrics",
      desc: "Specialized care for children.",
    },
    {
      icon: "🤱",
      title: "Gynecology",
      desc: "Women's healthcare services.",
    },
    {
      icon: "❤️",
      title: "Cardiology",
      desc: "Advanced heart treatment.",
    },
    {
      icon: "🧠",
      title: "Neurology",
      desc: "Brain and nervous system care.",
    },
    {
      icon: "💬",
      title: "Psychiatry",
      desc: "Mental health support.",
    },
  ];

  return (
    <section className="departments">
      <div className="section-title">
        Our Departments
      </div>

      <h2>For Your Health</h2>

      <div className="department-grid">
        {departments.map((dept, index) => (
          <div className="card" key={index}>
            <div className="card-icon">
              {dept.icon}
            </div>

            <h3>{dept.title}</h3>
            <p>{dept.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Departments;