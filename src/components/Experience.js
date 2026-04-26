import React from "react";
import "../styles/Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <h2>Experience</h2>

      {/* Ueducate Global - Current */}
      <div className="job">
        <h3>Software Developer – Ueducate Global Pvt Ltd</h3>
        <p>
          <strong>Aug 2025 - Present | Chennai</strong>
        </p>
        <ul>
          <li>
            Developing <strong>Adaptive Assessment Platform</strong> using <strong>React.js, Next.js, and PostgreSQL</strong>
          </li>
          <li>
            Integrated assessment system with <strong>Kabook</strong> educational platform
          </li>
          <li>
            Implemented <strong>dynamic question algorithms</strong> that adjust difficulty based on user performance
          </li>
          <li>
            Designed <strong>data visualization dashboards</strong> for performance analytics
          </li>
          <li>
            Optimized platform for <strong>scalability</strong> to handle thousands of concurrent users
          </li>
        </ul>
      </div>

      {/* Velozion Technologies - Combined Experience */}
      <div className="job">
        <h3>Full Stack Developer – Velozion Technologies</h3>
        <p>
          <strong>Dec 2023 - Jan 2025 | Bangalore</strong>
        </p>
        <p className="role-progression">
          <em>Progressed from Intern to Software Trainee</em>
        </p>
        <ul>
          <li>
            Developed and maintained <strong>10+ web applications</strong> using React.js, JavaScript, HTML/CSS
          </li>
          <li>
            Led development of <strong>Leave Management System</strong> used by 200+ employees
          </li>
          <li>
            Built <strong>Tours & Travels booking platform</strong> with real-time availability checks
          </li>
          <li>
            Implemented <strong>chatbot solutions</strong> that reduced customer service queries by 40%
          </li>
          <li>
            Redesigned legacy systems with <strong>mobile-responsive templates</strong> using Bootstrap
          </li>
          <li>
            Developed <strong>RESTful APIs</strong> with PHP and SQL for backend operations
          </li>
          <li>
            Optimized application performance, achieving <strong>60% faster load times</strong>
          </li>
          <li>
            Implemented <strong>form validation systems</strong> that reduced user errors by 75%
          </li>
        </ul>
      </div>

      {/* Sagent - Internship */}
      <div className="job">
        <h3>Software Engineer Intern – Sagent</h3>
        <p>
          <strong>Aug 2023 - Oct 2023 | Chennai</strong>
        </p>
        <ul>
          <li>
            Developed a <strong>LinkedIn-like platform</strong> using React.js, SQL.
          </li>
          <li>
            Integrated <strong>Maatram Foundation and Agaram Foundation</strong> for student authentication
          </li>
          <li>
            Implemented <strong>secure user authentication</strong> and identity verification systems
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;