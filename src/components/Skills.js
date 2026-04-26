import React from "react";
import "../styles/Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <h2 className="skills-title">Technical Skills</h2>
      
      <div className="skills-grid">
        {/* Programming Languages */}
        <div className="skills-category">
          <h3 className="category-title">Programming Languages</h3>
          <div className="skills-container">
            <span className="skill-badge">JavaScript</span>
          </div>
        </div>

        {/* Frontend Development */}
        <div className="skills-category">
          <h3 className="category-title">Frontend Development</h3>
          <div className="skills-container">
            <span className="skill-badge">HTML5</span>
            <span className="skill-badge">CSS3</span>
            <span className="skill-badge">React.js</span>
            <span className="skill-badge">Bootstrap</span>
            <span className="skill-badge">Responsive Design</span>
          </div>
        </div>

        {/* Backend Development */}
        <div className="skills-category">
          <h3 className="category-title">Backend Development</h3>
          <div className="skills-container">
            <span className="skill-badge">PHP</span>?
            <span className="skill-badge">SQL (MySQL)</span>
            <span className="skill-badge">RESTful APIs</span>
          </div>
        </div>

        {/* Tools & Technologies */}
        <div className="skills-category">
          <h3 className="category-title">Tools & Technologies</h3>
          <div className="skills-container">
            <span className="skill-badge">Git</span>
            <span className="skill-badge">GitHub</span>
            <span className="skill-badge">Postman</span>
            <span className="skill-badge">VS Code</span>
          </div>
        </div>

        {/* Other Skills */}
        <div className="skills-category">
          <h3 className="category-title">Other Skills</h3>
          <div className="skills-container">
            <span className="skill-badge">Role-Based Access Control</span>
            <span className="skill-badge">Authentication</span>
            <span className="skill-badge">UI/UX Optimization</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;