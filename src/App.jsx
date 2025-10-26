import React from 'react';
import './App.css'; // Import the CSS file
import meme from './meme.jpg';

// --- Reusable Component for Experience Section ---
const JobEntry = ({ date, title, company, location, responsibilities }) => (
  <div className="job-entry">
    <div className="job-entry-date">
      <p>{date}</p>
    </div>
    <div className="job-entry-details">
      <h3 className="entry-title">{title}</h3>
      <p className="entry-subtitle">{company}, {location}</p>
      <ul>
        {responsibilities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  </div>
);

const ContactContent = () => (
  <div className="contact-details">
    <div>
      <h4>Address</h4>
      <p>Blk 16 Lot 10 Honeysuckle St., Ajoya, Mexico, Pampanga 2021</p>
    </div>
    <div>
      <h4>Phone</h4>
      <p>+63 9270861292</p>
    </div>
    <div>
      <h4>E-mail</h4>
      <p>nfrignacio.student@ua.edu.ph</p>
    </div>
  </div>
);

const SkillsContent = () => (
  <ul className="skills-list">
    <li>Proficient in Java, Python, and C++</li>
    <li>Familiar with HTML, CSS, and JavaScript</li>
    <li>Experience with React and Node.js fundamentals</li>
    <li>Understanding of data structures and algorithms</li>
    <li>Strong analytical and problem-solving abilities</li>
    <li>Excellent communication and teamwork skills</li>
  </ul>
);

const Profile = () => (
  <section className="profile-summary">
    <p>
      Aspiring software developer and current Computer Science student at the University of the Assumption. Eager to apply academic knowledge in a practical setting, with a strong foundation in programming principles and a passion for learning new technologies. Seeking internship or entry-level opportunities to contribute to challenging projects and grow professionally.
    </p>
  </section>
);

const Education = () => (
  <section className="right-section">
    <div className="hr-line hr-line-top"></div>
    <h2 className="right-section-title">Education</h2>
    <div className="hr-line hr-line-bottom-edu"></div>

    <div className="education-entry">
      <h3 className="entry-title">
        Bachelor of Science: Computer Science
      </h3>
      <p className="entry-subtitle">
        University of the Assumption - San Fernando, Pampanga
      </p>
      <p className="entry-date">
        Expected Graduation: 2026
      </p>
    </div>
  </section>
);

const Experience = () => (
  <section className="right-section">
    <div className="hr-line hr-line-top"></div>
    <h2 className="right-section-title">Experience</h2>
    <div className="hr-line hr-line-bottom"></div>

    <JobEntry
      date="2024 - Current"
      title="IT Support Intern (Part-time)"
      company="University of the Assumption, IT Department"
      location="San Fernando, Pampanga"
      responsibilities={[
        "Assisted students and faculty with software installation and troubleshooting.",
        "Helped maintain campus computer labs and network infrastructure.",
        "Documented common issues and solutions in a shared knowledge base."
      ]}
    />

    <JobEntry
      date="2023 - 2024"
      title="Freelance Web Developer (Project-based)"
      company="Self-Employed"
      location="San Fernando, Pampanga"
      responsibilities={[
        "Developed a static website for a local small business using HTML, CSS, and JavaScript.",
        "Created a simple inventory management prototype using React and Firebase for a class project."
      ]}
    />
  </section>
);

export default function App() {
  return (
    <div className="app-container">
      <main className="resume-layout">
        <aside className="left-column">
          <header className="left-column-header">
            <img src={meme} alt="Nhico Francis Ignacio" className="profile-pic" />
            <h1 className="header-name">
              Nhico Francis<br />Ignacio
            </h1>
          </header>

          <section className="left-section">
            <div className="left-section-title-bar">
              <h2 className="left-section-title">Contact</h2>
            </div>
            <div className="left-section-content">
              <ContactContent />
            </div>
          </section>

          <section className="left-section skills-section">
            <div className="left-section-title-bar">
              <h2 className="left-section-title">Skills</h2>
            </div>
            <div className="left-section-content">
              <SkillsContent />
            </div>
          </section>
        </aside>

        <section className="right-column">
          <Profile />
          <Education />
          <Experience />
        </section>
      </main>
    </div>
  );
}
