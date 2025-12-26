import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-light border-top mt-auto">
      <div className="container py-3 d-flex justify-content-center gap-4">
        <Link to="/about" className="text-decoration-none text-muted">
          About
        </Link>
        <Link to="/contact" className="text-decoration-none text-muted">
          Contact
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
