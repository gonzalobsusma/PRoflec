import "./header.css";

function Navbar() {
  return (
    <header className="navbar" role="banner">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="nav-left">
        <a href="#home" className="logo" aria-label="Go to homepage">
          <span className="logo-main">PC</span>
          <span className="logo-accent">Buddy</span>
        </a>
      </div>
      <nav className="nav-links" aria-label="Primary navigation">
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#shop">Shop</a>
          </li>
          <li>
            <a href="#cart">Cart</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;