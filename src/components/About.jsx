import './About.css';

const About = () => {
  return (
    <section className="about">
      <div className="container">
        <h2>À propos de moi</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Je suis développeur passionné par la création d'applications web 
              innovantes et performantes. Avec [X] années d'expérience, j'ai 
              travaillé sur divers projets allant du e-commerce aux applications 
              d'entreprise.
            </p>
            <h3>Compétences techniques</h3>
            <div className="skills">
              <span>Langage C </span>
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