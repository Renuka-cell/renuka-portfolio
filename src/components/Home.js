import React from "react";
import profileImage from "../assets/renuka_profile_image.png";

function Home() {
  return (
    <div className="section-shell home-shell">
      <div className="hero-copy">
        <p className="eyebrow">Welcome</p>

        <h1>Hi, I&apos;m Renuka.</h1>

        <p className="hero-note">
          Computer Science undergraduate | Generalist Intern
        </p>

        <p className="lead">
          I&apos;m a Computer Science undergraduate and worked as a
          Generalist Intern at Prinent Technology LLP, where I handled
          responsibilities related to management, trainee coordination,
          development, and marketing activities.
        </p>

        <p className="lead">
          During my internship, I also contributed to the development of a
          Courier Management System project while gaining practical experience
          in full-stack development, project workflows, teamwork, and
          problem-solving.
        </p>

        <div className="hero-tags">
          <span>Management</span>
          <span>Development</span>
          <span>Marketing</span>
          <span>Full Stack Development</span>
          <span>Problem Solving</span>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-frame">
          <img
            src={profileImage}
            alt="Renuka profile"
            className="profile-image"
          />

          <div className="profile-overlay">
            <h2>Renuka Balaji Biradar</h2>
            <p>Generalist Intern at Prinent Technology LLP</p>

            <div className="profile-points">
              <span>B.Tech CSE</span>
              <span>RHCSA Certified</span>
              <span>Management + Development + Marketing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;