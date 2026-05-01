import React from "react";

function Contact() {
  return (
    <div className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let&apos;s connect</h2>
      </div>

      <div className="content-card about-card">
        <p>
          If you want to reach me about opportunities, projects, or
          collaboration, you can use any of the contacts below.
        </p>
      </div>

      <div className="contact-grid" style={{ marginTop: "18px" }}>
        <a className="contact-card" href="mailto:renukabiradar2004@gmail.com">
          <span>Email</span>
          <strong>renukabiradar2004@gmail.com</strong>
        </a>
        <a className="contact-card" href="tel:+919010299085">
          <span>Phone</span>
          <strong>+91 9010299085</strong>
        </a>
        <a
          className="contact-card"
          href="https://github.com/Renuka-cell"
          target="_blank"
          rel="noreferrer"
        >
          <span>GitHub</span>
          <strong>github.com/Renuka-cell</strong>
        </a>
        <a
          className="contact-card"
          href="https://www.linkedin.com/in/renuka-biradar-782100273/"
          target="_blank"
          rel="noreferrer"
        >
          <span>LinkedIn</span>
          <strong>linkedin.com/in/renuka-biradar-782100273</strong>
        </a>
      </div>
    </div>
  );
}

export default Contact;
