import fav from './assets/1.jpg'
import './hero.css'
function Hero(){
    return(
     <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="orange-text">I design products</span><br />
              that delight and<br />
              inspire people.
            </h1>
            <p className="hero-description">
              Hi! I'm Jake, a product designer based in Berlin. I create
              user-friendly interfaces for fast-growing startups.
            </p>
            <div className="hero-buttons">
              <button className="primary-btn">Book a call</button>
              <button className="secondary-btn">Download CV →</button>
            </div>
          </div>
          <div className="hero-image"><img src={fav} alt="" /></div>
        </div>
      </section>
    );
}
export default Hero