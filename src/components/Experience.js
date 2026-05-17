import React from "react";

const experiences = [
  {
    role: "Generalist Intern",
    company: "Prinent Technology LLP",
    duration: "January 2026 - May 2026",
    description: [
      "Handled responsibilities related to management, trainee coordination, development, and marketing activities.",
      "Worked collaboratively on operational and technical tasks within the organization.",
      "Contributed to the development and improvement of a Courier Management System project.",
      "Gained practical exposure to project workflows, teamwork, debugging, and software development processes.",
    ],
  },
];

function Experience() {
  return (
    <div className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Experience</p>
        <h2>Where I’ve worked</h2>
      </div>

      <div className="experience-grid">
        {experiences.map((exp, index) => (
          <article className="experience-card" key={index}>
            <h3>{exp.role}</h3>
            <p className="exp-company">{exp.company}</p>
            <p className="exp-duration">{exp.duration}</p>

            <ul>
              {exp.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Experience;