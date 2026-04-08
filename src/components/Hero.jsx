import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Hello,I am <span className="highlight">HASSAINE Lina</span></h1>
        <h2>Software Engineering Student</h2>
        <p>I create modern and performant web applications</p>
        <div className="hero-buttons">
          <button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            View my projects
          </button>
          <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Contact me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;