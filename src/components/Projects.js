import React, { useState } from "react";
import "../styles/Projects.css";
import { FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "Adaptive Assessment Platform",
      description: (
        <>
          A <b>dynamic assessment system</b> that adjusts difficulty based on user performance.
          <ul>
            <li>Integrated with <b>Kabook</b> educational platform</li>
            <li>Real-time performance analytics dashboard</li>
            <li>Scalable backend to handle thousands of users</li>
            <li>Dynamic question algorithm for personalized assessments</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React.js, Next.js, PostgreSQL, Tailwind CSS</p>
        </>
      ),
      link: "#" // Replace with actual link
    },
    {
      title: "E-Commerce App",
      description: (
        <>
          A clean and responsive <b>e-commerce platform</b> with shopping cart functionality.
          <ul>
            <li>Responsive UI using Bootstrap</li>
            <li>Add to Cart, Checkout flow, and Order summary</li>
            <li>Product filtering and dynamic routing</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React.js, Redux, Bootstrap</p>
        </>
      ),
      link: "https://ecommerce-u.netlify.app/"
    },
    {
      title: "Recipe Finder App",
      description: (
        <>
          A <b>recipe search platform</b> where users can find and save recipes.
          <ul>
            <li>Search by ingredients or dish name</li>
            <li>Favorites with local storage</li>
            <li>Responsive grid layout for recipe cards</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React.js, Redux, CSS Modules</p>
        </>
      ),
      link: "https://find-recei.netlify.app/"
    },
    {
      title: "Financial Dashboard",
      description: (
        <>
          An interactive <b>dashboard to track expenses and analytics</b>.
          <ul>
            <li>Dynamic charts using Chart.js</li>
            <li>Light/Dark mode toggle</li>
            <li>User-friendly layout and navigation</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React.js, Chart.js, Tailwind CSS</p>
        </>
      ),
      link: "https://financial-das.netlify.app/"
    },
    {
      title: "Note Taking App",
      description: (
        <>
          A <b>fast and responsive note taking application</b>.
          <ul>
            <li>Create, edit, and delete notes</li>
            <li>Search and filter functionality</li>
            <li>Performance optimization</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React.js, Python, MySQL</p>
        </>
      ),
      link: "https://github.com/shahithabanu/note-app"
    },
    {
      title: "Blog CMS",
      description: (
        <>
          A <b>content management platform</b> with role-based access.
          <ul>
            <li>Super Admin: Manage editors & articles</li>
            <li>Editor: Add and view articles</li>
            <li>Guest Dashboard: View without login</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React, JavaScript, PHP, SQL, Bootstrap</p>
        </>
      ),
      link: "https://github.com/shahithabanu/blog.git"
    },
    {
      title: "Employee Management System",
      description: (
        <>
          A <b>role-based employee platform</b> with leave management.
          <ul>
            <li>Super Admin: Manage HRs & Employees</li>
            <li>HR: Oversee employee data & leaves</li>
            <li>Employee: Apply leaves, track status</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React, PHP, SQL, Bootstrap</p>
        </>
      ),
      link: "https://github.com/shahithabanu/admin-hr-employee-.git"
    },
    {
      title: "Chatbot Integration",
      description: (
        <>
          A <b>chatbot solution</b> to automate workflows.
          <ul>
            <li>Integrated into multiple platforms</li>
            <li>Customizable responses</li>
            <li>Reduced customer service queries by 40%</li>
          </ul>
          <p className="tech-stack"><strong>Tech Stack:</strong> React.js, Node.js, Dialogflow, REST APIs</p>
        </>
      ),
      link: "#" // Replace with actual link
    }
  ];

  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="project-list">
        {displayedProjects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <div className="description">{project.description}</div>
            <a 
              href={project.link} 
              className="btn" 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={(e) => project.link === "#" ? e.preventDefault() : null}
            >
              {project.link === "#" ? "" : "Live Demo"} <FaExternalLinkAlt />
            </a>
          </div>
        ))}
      </div>
      {projects.length > 3 && (
        <div className="more-btn-container">
          <button className="more-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Less" : "More Projects"}
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;