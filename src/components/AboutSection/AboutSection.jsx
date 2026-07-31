import './AboutSection.css';

function AboutSection() {
  return (
    <section id='about' className='about-section'>
      <div className='about-wrapper container'>
        <div className='about-image'>
          <img src='/Photo.jpeg' alt='Kuldeep' />
        </div>
        <div className='about-copy'>
          <h1>About Me</h1>
          <p>Hi! I'm Kuldeep, a 2nd year CSE student passionate about coding, problem-solving, and building innovative projects.</p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
