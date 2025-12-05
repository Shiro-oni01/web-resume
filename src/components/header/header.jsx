import './header.css';


function Header(){
      return (
 <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">Portfolio Creator</div>
            <nav className="nav">
              <a href="#about" className="nav-link">About</a>
              <a href="#services" className="nav-link">Services</a>
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#blog" className="nav-link">Blog</a>
              <a href="#contact" className="book-call-link">Book a call →</a>
            </nav>
          </div>
        </div>
      </header>
  );
}
export default Header