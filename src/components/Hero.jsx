import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Bonjour, je suis <span className="highlight">HASSAINE Lina</span></h1>
        <h2>Développeur Full Stack</h2>
        <p>Je crée des applications web modernes et performantes</p>
        <div className="hero-buttons">
          <button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            Voir mes projets
          </button>
          <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Me contacter
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;