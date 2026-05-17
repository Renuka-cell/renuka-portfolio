import React from "react";

const projects = [
  {
    title: "Financial Management System",
    description:
      "Backend development for vendor, bill, and payment management with role-based access control plus analytics and dashboard reporting.",
  },

  {
    title: "Cloud-Based Link Monitoring & Reporting System",
    description:
      "Developed a cloud-based platform to monitor website links, detect broken URLs, analyze response performance, and generate automated reports with cloud-based storage integration.",
  },

  {
    title: "Courier Management System",
    description:
      "Contributed to the development and improvement of a Courier Management System during internship. Worked on project workflows, management support, debugging, and system-related development activities.",
  },

  {
    title: "Supabase Todo App",
    description:
      "A full-stack todo application with secure authentication, user-specific CRUD operations, priority tracking, and Row Level Security.",
  },

  {
    title: "Adaptive Edge Detection",
    description:
      "An adaptive edge detection project that combines classical image processing with machine learning to improve detection accuracy.",
  },

  {
    title: "Coffee Shop Sales Dashboard",
    description:
      "Built interactive dashboards using Microsoft Excel and Power BI to analyze coffee shop sales data. Included insights on revenue trends, product performance, customer behavior, and time-based sales patterns using SQL-based data handling and visualization techniques.",
  },

  {
    title: "SQL Query Collection (PostgreSQL)",
    description:
      "Developed a structured collection of SQL queries using PostgreSQL, covering data retrieval, joins, aggregations, subqueries, and optimization techniques. Focused on writing efficient queries for real-world scenarios and improving query performance.",
  },
];

function Projects() {
  return (
    <div className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work</h2>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;