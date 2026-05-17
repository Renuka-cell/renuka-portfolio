import React from "react";

function About() {
  return (
    <div className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">About me</p>
        <h2>A quick introduction</h2>
      </div>

      <div className="content-card about-card">
        <p>
          I am a Computer Science undergraduate with experience in
          development, management, and technical project coordination.
          I enjoy working on practical systems that are reliable,
          user-friendly, and well-structured.
        </p>

        <p>
          During my internship at Prinent Technology LLP, I worked as a
          Generalist Intern handling responsibilities related to management,
          trainee coordination, development, and marketing activities.
        </p>

        <p>
          I also contributed to the development of a Courier Management
          System project, where I gained hands-on experience in project
          workflows, debugging, frontend/backend support, and system
          management.
        </p>

        <p>
          I enjoy solving technical problems, learning new technologies,
          collaborating with teams, and turning ideas into practical
          working applications.
        </p>

        <div className="about-grid">
          <div className="info-block">
            <h3>Education</h3>
            <p>
              B.Tech in Computer Science and Engineering at Maharashtra
              Institute of Technology, Chhatrapati Sambhaji Nagar.
            </p>
          </div>

          <div className="info-block">
            <h3>Experience</h3>
            <p>
              Generalist Intern at Prinent Technology LLP, working on
              management, trainee coordination, development, marketing,
              and project-related activities including a Courier
              Management System.
            </p>
          </div>

          <div className="info-block">
            <h3>Focus</h3>
            <p>
              Full-stack development, project coordination, practical
              problem solving, management activities, and system-based
              application development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;