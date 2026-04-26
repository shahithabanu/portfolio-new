import React from "react";
import { motion } from "framer-motion";
import "../styles/Home.css";
import profileImg from "../assets/bg_photo.jpeg";
import resume from "../assets/Resume.pdf";

const Home = () => {
  return (
    <section id="home" className="home">
      {/* Left Side: Text Content */}
      <motion.div
        className="content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>
          Hi, I'm <span>Shahitha Banu</span>
        </h1>
        <p className="subtitle">Frontend Developer | React Enthusiast</p>
        <p className="description">
          I build responsive, user-friendly web applications with modern technologies.
          Passionate about creating efficient solutions with clean code.
        </p>
        <div className="button-group">
          <a href={resume} download className="btn primary">
            Download Resume
          </a>
          <a href="#contact" className="btn secondary">
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* Right Side: Profile Image */}
      <motion.div
        className="image-container"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={profileImg} alt="Shahitha Banu" className="profile-img" />
      </motion.div>
    </section>
  );
};

export default Home;