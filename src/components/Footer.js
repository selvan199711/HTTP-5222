const Footer = ({ name }) => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>© {year} {name}. Crafted with React + Express.</p>
    </footer>
  );
};

export default Footer;
