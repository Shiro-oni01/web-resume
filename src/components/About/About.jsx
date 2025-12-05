// import styles from './About.css'
// const About = () => {
//     return(
//     <section className="about">
//         <div className="container">
//           <p className="section-label">PRODUCT DESIGNER</p>
//           <h2 className="section-title">That's me!</h2>

//           <p className="about-desc">
//             Over the past 12 years, I've worked with a diverse range of clients...
//           </p>

//           <div className="about-images">
//             <div className="about-image"></div>
//             <div className="about-image"></div>
//             <div className="about-image"></div>
//           </div>
//         </div>
//       </section>
//     )
// }
// export default About;
import styles from './About.css';
import image from './assets/1.png'
import image2 from './assets/2.png'
import image3 from './assets/3.png'

const About = () => {
  return (
    <section className="about">
      <div className="container">
        <p className="section-label">PRODUCT DESIGNER</p>
        <h2 className="section-title">That's me!</h2>

        <p className="about-desc">
          Over the past 12 years, I've worked with a diverse range of clients...
        </p>

        <div className="about-images">
          <img className="about-image" src={image} alt="About 1" />
          <img className="about-image" src={image2} alt="About 2" />
          <img className="about-image" src={image3} alt="About 3" />
        </div>
      </div>
    </section>
  );
};

export default About;
