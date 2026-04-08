import './Contact.css';

const Contact = () => {
  return (
    <section className="contact">
      <div className="container">
        <h2>Me contacter</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon"></span>
              <div>
                <h3>Email</h3>
                <a href="mailto:votre.email@gmail.com">linaa.linaa.20208@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;