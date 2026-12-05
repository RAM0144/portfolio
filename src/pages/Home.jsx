import './Home.css';

function Home() {
  return (
    <div className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Full Stack Developer</p>
        <h1>Hi, I’m <span>Ramkumar.</span></h1>
        <p className="hero-subtitle">Building modern, user-focused web applications.</p>
        <p className="muted hero-description">I work with React, Next.js, Node.js and databases to build full-stack applications, from responsive interfaces to secure APIs and deployment.</p>
        <div className="button-row">
          <a className="button button-primary" href="#projects">View Projects <span aria-hidden="true">↗</span></a>
          <a className="button button-secondary" href="#contact">Contact Me</a>
        </div>
        <div className="hero-stack" aria-label="Core technologies">React.js <span>·</span> Next.js <span>·</span> Node.js <span>·</span> PostgreSQL</div>
      </div>
      <div className="portrait-wrap">
        <img src="/Ramkumar.jpg" alt="Ramkumar, Full Stack Developer" className="profile-img" />
      </div>
      <a className="scroll-cue" href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
    </div>
  );
}

export default Home;
