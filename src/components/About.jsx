import './About.css';

const About = () => {
  return (
    <section className="about">
      <div className="container">
        <h2>About me </h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a software engineering student passionate about creating  
              innovative and perfomant web applications. I have worked on various 
              projects.
              
            </p>
            <h3>Technical skills</h3>
            <div className="skills">
              <span> C </span>
              <span>Java</span>
              <span>Python</span>
              <span>C++</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>React</span>
              <span>Vite</span>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;