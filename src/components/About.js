import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <div className="about-content">
        <p>
          I'm Shahitha Banu, a passionate <strong>Frontend Developer</strong> with expertise in building modern, responsive, and high-performance web applications. With a strong foundation in both frontend and backend technologies, I create seamless digital experiences that users love.
        </p>
        
        <h3>Technical Skills</h3>
        <ul className="skills-list">
          <li><strong>Frontend:</strong> HTML5, CSS3, JavaScript (ES6+), React.js, Next.js</li>
          <li><strong>Styling:</strong> Tailwind CSS, Bootstrap, CSS Modules</li>
          <li><strong>Backend:</strong> Node.js, PHP, PostgreSQL, SQL</li>
          <li><strong>Tools:</strong> Git, GitHub, RESTful APIs, Postman</li>
        </ul>
        
        <h3>Projects & Experience</h3>
        <p>
          I've developed several impactful projects including:
        </p>
        <ul>
          <li><strong>Adaptive Assessment Platform:</strong> Built an intelligent assessment system that adapts to user responses, implementing complex algorithms to personalize the testing experience.</li>
          <li>Role-based employee management systems with secure authentication</li>
          <li>Content management platforms with dynamic UI components</li>
          <li>Chatbot integrations with natural language processing capabilities</li>
        </ul>
        
        <p>
          My professional journey includes valuable experience at <strong>Sagent</strong> and <strong>Velozion Technologies</strong>, where I honed my skills in creating scalable applications that streamline workflows and enhance user engagement.
        </p>
        
        <p>
          What drives me is the intersection of <strong>clean code</strong> and <strong>intuitive design</strong>. I'm passionate about performance optimization, accessibility, and staying current with emerging web technologies. When I'm not coding, you'll find me contributing to open-source projects or exploring new frameworks to expand my skill set.
        </p>
      </div>
    </section>
  );
};

export default About;