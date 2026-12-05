function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <p>&copy; {year} Ramkumar · Built with React and CSS</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
export default Footer;
