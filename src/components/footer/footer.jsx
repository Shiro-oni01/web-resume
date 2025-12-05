
import './footer.css'

function Footer(){
    return(
        <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <h3>Portfolio Creator</h3>
            <p>4353 Delaware Avenue, San Francisco, USA</p>
            <p>hi@hello.com</p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <a href="#">About</a>
              <a href="#">Contact</a>
              <a href="#">Dribbble</a>
            </div>
            <div className="footer-col">
              <a href="#">Services</a>
              <a href="#">Blog</a>
              <a href="#">Instagram</a>
            </div>
            <div className="footer-col">
              <a href="#">Experience</a>
              <a href="#">Projects</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © All rights reserved · Sunit Hegde · Powered by Webflow
        </div>
      </footer>
    );
}
export default Footer