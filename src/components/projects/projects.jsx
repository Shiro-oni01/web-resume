import im from './assets/2.png'
import im2 from './assets/3.png'
import im3 from './assets/4.png'
import './projects.css'

function Project(){
    return(
      <section className="projects">
        <div className="container">
          <div className="projects-header">
            <div>
              <p className="section-label">PROJECTS</p>
              <h2 className="section-title">
                I bring results.<br />My clients are proof.
              </h2>
            </div>
            <button className="primary-btn">View all projects</button>
          </div>

          <div className="projects-grid">
  {[
    { title: "Soulful Rebrand", cat: "BRANDING", img: im },
    { title: "Datadash Product design", cat: "PRODUCT DESIGN", img: im2 },
    { title: "Maize Website Design", cat: "WEB DESIGN", img: im3 }
  ].map((p, i) => (
    <div key={i} className="project-card">
      <img src={p.img} alt={p.title} className="project-image" />

      <div className="project-info">
        <p className="project-category">{p.cat}</p>
        <h3 className="project-title">{p.title}</h3>
        <a href="#" className="project-link">View Project →</a>
      </div>
    </div>
  ))}
</div>

        </div>
      </section>
    );
}
export default Project