import { useEffect } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Keep the former page URLs working as section links.
    const legacy = { '/about': 'about', '/projects': 'projects', '/contact': 'contact' };
    const section = legacy[window.location.pathname];
    if (section) window.history.replaceState(null, '', `/#${section}`);
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-entered');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" className="site-container">
        <section id="home" aria-label="Home"><Home /></section>
        <section id="about" className="portfolio-section reveal-section"><About /></section>
        <section id="skills" className="portfolio-section reveal-section"><Skills /></section>
        <section id="projects" className="portfolio-section reveal-section"><Projects /></section>
        <section id="contact" className="portfolio-section reveal-section"><Contact /></section>
      </main>
      <Footer />
    </>
  );
}

export default App;
