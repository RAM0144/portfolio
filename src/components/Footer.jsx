function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white text-center py-4">
      <p className="mb-1">&copy; {year} Ramkumar</p>
      <small className="text-secondary">Designed & built with React and Bootstrap</small>
    </footer>
  );
}

export default Footer;