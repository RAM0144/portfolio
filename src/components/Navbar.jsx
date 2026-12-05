import { useEffect, useRef, useState } from 'react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    function updateActiveSection() {
      const offset = (headerRef.current?.offsetHeight || 72) + 32;
      let current = 'home';
      for (const { id } of navItems) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) current = id;
      }
      const scrollable = document.documentElement.scrollHeight > window.innerHeight + 2;
      if (scrollable && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = 'contact';
      setActiveSection(current);
    }
    function handleScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    }
    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function handleOutside(event) {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    }
    const desktop = window.matchMedia('(min-width: 769px)');
    const closeOnDesktop = event => { if (event.matches) setMenuOpen(false); };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handleOutside);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handleOutside);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="site-container nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>RK<span>.dev</span></a>
        <button type="button" className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-expanded={menuOpen} aria-controls="nav-links" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          ref={toggleRef} onClick={() => setMenuOpen(open => !open)}>
          <span /><span /><span />
        </button>
        <div id="nav-links" className={`nav-panel ${menuOpen ? 'is-open' : ''}`}>
          <ul className="nav-links">
            {navItems.map(({ id, label }) => (
              <li key={id}><a href={`#${id}`} className={activeSection === id ? 'active' : undefined}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
